// .\src\controllers\membresia.controller.js
import repository from '../repositories/RepositoryMembresia.js'
import clubRepository from '../repositories/RepositoryClub.js'
import rolInternoRepository from '../repositories/RepositoryRolInterno.js'

const MAX_MENSAJE = 300;
const MAX_MOTIVO = 300;
const ROL_MIEMBRO = 'Miembro';
const ROL_PRESIDENTE = 'Presidente';

const hoy = () => new Date().toLocaleDateString('en-CA');

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// La clave es compuesta: /:estudianteId/:clubId
const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.estudianteId, req.params.clubId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByClub = async (req, resp) => {
  const respuesta = (await repository.findAll())?.filter(m => m.clubId === Number(req.params.clubId));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByEstudiante = async (req, resp) => {
  const respuesta = (await repository.findAll())?.filter(m => m.estudianteId === Number(req.params.estudianteId));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// Solicitar ingreso: el mensaje de presentación es opcional.
// Club abierto: queda como miembro. Con aprobación: queda pendiente
const create = async (req, resp) => {
  const { estudianteId, clubId, mensajePresentacion } = req.body;

  if (!estudianteId || !clubId)
    return sendResponse(null, "El estudiante y el club son obligatorios.", 400, resp);

  if (mensajePresentacion && mensajePresentacion.trim().length > MAX_MENSAJE)
    return sendResponse(null, `El mensaje admite máximo ${MAX_MENSAJE} caracteres.`, 400, resp);

  const club = await clubRepository.findOne(clubId);
  if (!club)
    return sendResponse(null, "No se encontró el club.", 404, resp);

  if (club.estado !== 'Activo')
    return sendResponse(null, "El club no recibe solicitudes.", 400, resp);

  const existente = await repository.findOne(estudianteId, clubId);
  if (existente && ['miembro', 'pendiente'].includes(existente.tipoEstado))
    return sendResponse(null, "Ya eres miembro o tienes una solicitud pendiente.", 400, resp);

  const rol = (await rolInternoRepository.findAll() ?? []).find(r => r.nombreM === ROL_MIEMBRO);
  if (!rol)
    return sendResponse(null, "No existe el rol interno 'Miembro'.", 400, resp);

  // una solicitud rechazada o un retiro anterior se reemplaza por la nueva
  if (existente)
    await repository.remove(estudianteId, clubId);

  const abierto = club.modalidadIngreso === 'abierto';
  const respuesta = await repository.create({
    estudianteId,
    clubId,
    tipoEstado: abierto ? 'miembro' : 'pendiente',
    rolInternoId: rol.id,
    esDirectiva: false,
    esClubPrincipal: false,
    mensajePresentacion: mensajePresentacion?.trim() || null,
    fechaSolicitud: hoy(),
    fechaIngreso: abierto ? hoy() : null
  });
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

// Bandeja de solicitudes: aprobar o rechazar varias a la vez
const responder = async (req, resp) => {
  const { estudianteIds, aprobar } = req.body;

  if (!Array.isArray(estudianteIds) || estudianteIds.length === 0 || typeof aprobar !== 'boolean')
    return sendResponse(null, "Indica las solicitudes y si se aprueban (true/false).", 400, resp);

  const ids = estudianteIds.map(Number);
  const pendientes = (await repository.findAll() ?? []).filter(m =>
    m.clubId === Number(req.params.clubId) && m.tipoEstado === 'pendiente' && ids.includes(m.estudianteId));

  if (pendientes.length === 0)
    return sendResponse(null, "No se encontraron solicitudes pendientes.", 404, resp);

  for (const m of pendientes)
    await repository.update(
      aprobar ? { tipoEstado: 'miembro', fechaIngreso: hoy() } : { tipoEstado: 'rechazada' },
      m.estudianteId, m.clubId);

  const respuesta = await Promise.all(pendientes.map(m => repository.findOne(m.estudianteId, m.clubId)));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// Asignar un rol interno. Los roles únicos reemplazan a quien los ocupa, que pasa a ser miembro.
// La presidencia y la directiva no se cambian
const cambiarRol = async (req, resp) => {
  const { rolInternoId } = req.body;

  if (!rolInternoId)
    return sendResponse(null, "El rol es obligatorio.", 400, resp);

  const miembro = await repository.findOne(req.params.estudianteId, req.params.clubId);
  if (!miembro || miembro.tipoEstado !== 'miembro')
    return sendResponse(null, "No se encontró.", 404, resp);

  const roles = await rolInternoRepository.findAll() ?? [];
  const rolNuevo = roles.find(r => r.id === Number(rolInternoId));
  const rolMiembro = roles.find(r => r.nombreM === ROL_MIEMBRO);
  const presidente = roles.find(r => r.nombreM === ROL_PRESIDENTE);
  if (!rolNuevo || !rolMiembro)
    return sendResponse(null, "No se encontró el rol.", 404, resp);

  if (miembro.esDirectiva)
    return sendResponse(null, "El cargo de la directiva no se cambia.", 400, resp);

  if (miembro.rolInternoId === presidente?.id || rolNuevo.id === presidente?.id)
    return sendResponse(null, "La presidencia no se reasigna desde aquí.", 400, resp);

  const ocupante = rolNuevo.esUnico
    ? (await repository.findAll() ?? []).find(m =>
        m.clubId === miembro.clubId && m.tipoEstado === 'miembro' &&
        m.rolInternoId === rolNuevo.id && m.estudianteId !== miembro.estudianteId)
    : null;

  if (ocupante?.esDirectiva)
    return sendResponse(null, "Ese cargo lo ocupa la directiva del club.", 400, resp);

  if (ocupante)
    await repository.update({ rolInternoId: rolMiembro.id }, ocupante.estudianteId, ocupante.clubId);

  const actualizado = await repository.update({ rolInternoId: rolNuevo.id }, miembro.estudianteId, miembro.clubId);
  if (!actualizado || actualizado[0] === 0)
    return sendResponse(null, "No se pudo actualizar.", 400, resp);

  const respuesta = await repository.findOne(miembro.estudianteId, miembro.clubId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// La directiva retira a un miembro: el motivo es obligatorio y la membresía queda como "retirado"
const retirarMiembro = async (req, resp) => {
  const { motivo } = req.body;

  if (!motivo?.trim() || motivo.trim().length > MAX_MOTIVO)
    return sendResponse(null, `El motivo es obligatorio (máximo ${MAX_MOTIVO} caracteres).`, 400, resp);

  const miembro = await repository.findOne(req.params.estudianteId, req.params.clubId);
  if (!miembro || miembro.tipoEstado !== 'miembro')
    return sendResponse(null, "No se encontró.", 404, resp);

  if (miembro.esDirectiva || miembro.RolInterno?.nombreM === ROL_PRESIDENTE)
    return sendResponse(null, "La presidencia y la directiva no se pueden retirar.", 400, resp);

  const actualizado = await repository.update({
    tipoEstado: 'retirado',
    motivoRetiro: motivo.trim(),
    fechaRetiro: hoy()
  }, miembro.estudianteId, miembro.clubId);
  if (!actualizado || actualizado[0] === 0)
    return sendResponse(null, "No se pudo actualizar.", 400, resp);

  const respuesta = await repository.findOne(miembro.estudianteId, miembro.clubId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// El estudiante se retira del club o quita su solicitud (la directiva no se retira de su club)
const remove = async (req, resp) => {
  const membresia = await repository.findOne(req.params.estudianteId, req.params.clubId);
  if (membresia?.esDirectiva)
    return sendResponse(null, "La directiva no se puede retirar de su club.", 400, resp);

  const respuesta = await repository.remove(req.params.estudianteId, req.params.clubId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const sendResponse = (respuesta, menssage, errorCode, resp) => {
  if (!respuesta)
    return resp.status(errorCode).json({ success: false, menssage })
  else
    return resp.status(200).json(respuesta);
}

const controller = { findAll, findOne, findByClub, findByEstudiante, create, responder, cambiarRol, retirarMiembro, remove }

export default controller;