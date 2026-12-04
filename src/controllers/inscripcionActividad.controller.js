// .\src\controllers\inscripcionActividad.controller.js
import repository from '../repositories/RepositoryInscripcionActividad.js'
import actividadRepository from '../repositories/RepositoryActividad.js'
import membresiaRepository from '../repositories/RepositoryMembresia.js'
import estadoRepository from '../repositories/RepositoryEstado.js'

const hoy = () => new Date().toLocaleDateString('en-CA');

// Confirmados de una actividad
const confirmadosDe = async (actividadId) =>
  (await repository.findAll() ?? []).filter(i => i.actividadId === Number(actividadId) && i.estadoCupo === 'confirmado');

// El registro de asistencia solo se modifica mientras la actividad está publicada
const actividadPublicada = async (actividadId) => {
  const actividad = await actividadRepository.findOne(actividadId);
  return actividad?.Estado?.nombre === 'Publicada' ? actividad : null;
}

const findAll = async (req, resp, next) => {
  try {
    const respuesta = await repository.findAll();
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// La clave es compuesta: /:estudianteId/:actividadId
const findOne = async (req, resp, next) => {
  try {
    const respuesta = await repository.findOne(req.params.estudianteId, req.params.actividadId);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Inscritos y lista de espera de una actividad (la lista de espera va en orden de inscripción)
const findByActividad = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())
      ?.filter(i => i.actividadId === Number(req.params.actividadId))
      .sort((a, b) => new Date(a.fechaInscripcion) - new Date(b.fechaInscripcion));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Mis inscripciones
const findByEstudiante = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())?.filter(i => i.estudianteId === Number(req.params.estudianteId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Inscribirse: confirmada si hay cupo, si no pasa a la lista de espera
const create = async (req, resp, next) => {
  try {
    const { estudianteId, actividadId } = req.body ?? {};

    if (!estudianteId || !actividadId)
      return sendResponse(null, "El estudiante y la actividad son obligatorios.", 400, resp);

    const actividad = await actividadRepository.findOne(actividadId);
    if (!actividad)
      return sendResponse(null, "No se encontró la actividad.", 404, resp);

    if (actividad.Estado?.nombre !== 'Publicada' || actividad.fecha < hoy())
      return sendResponse(null, "La actividad no admite inscripciones.", 400, resp);

    if (await repository.findOne(estudianteId, actividadId))
      return sendResponse(null, "Ya estás inscrito en esta actividad.", 400, resp);

    if (!actividad.abiertaANoMiembros) {
      const membresia = await membresiaRepository.findOne(estudianteId, actividad.clubId);
      if (membresia?.tipoEstado !== 'miembro')
        return sendResponse(null, "Solo los miembros del club pueden inscribirse.", 400, resp);
    }

    const confirmados = await confirmadosDe(actividad.id);
    const respuesta = await repository.create({
      estudianteId,
      actividadId,
      estadoCupo: confirmados.length < actividad.cupoMaximo ? 'confirmado' : 'espera',
      fechaInscripcion: new Date(),
      asistio: null
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Marcar asistencia de un inscrito confirmado
const marcarAsistencia = async (req, resp, next) => {
  try {
    const { asistio } = req.body ?? {};

    if (typeof asistio !== 'boolean')
      return sendResponse(null, "Indica si asistió (true/false).", 400, resp);

    if (!(await actividadPublicada(req.params.actividadId)))
      return sendResponse(null, "El registro de asistencia ya no se puede modificar.", 400, resp);

    const inscripcion = await repository.findOne(req.params.estudianteId, req.params.actividadId);
    if (!inscripcion || inscripcion.estadoCupo !== 'confirmado')
      return sendResponse(null, "No se encontró.", 404, resp);

    const actualizado = await repository.update({ asistio }, inscripcion.estudianteId, inscripcion.actividadId);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(inscripcion.estudianteId, inscripcion.actividadId);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// "Marcar todos": todos los confirmados asistieron
const marcarTodos = async (req, resp, next) => {
  try {
    if (!(await actividadPublicada(req.params.actividadId)))
      return sendResponse(null, "El registro de asistencia ya no se puede modificar.", 400, resp);

    const confirmados = await confirmadosDe(req.params.actividadId);
    for (const i of confirmados)
      await repository.update({ asistio: true }, i.estudianteId, i.actividadId);

    return sendResponse({ success: true, marcados: confirmados.length }, "No se pudo actualizar.", 400, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Cerrar el registro: quien siga sin marcar cuenta como "no asistió" y la actividad pasa a Cerrada
const cerrarAsistencia = async (req, resp, next) => {
  try {
    const actividad = await actividadPublicada(req.params.actividadId);
    if (!actividad)
      return sendResponse(null, "El registro de asistencia ya no se puede modificar.", 400, resp);

    const cerrada = (await estadoRepository.findAll() ?? []).find(e => e.nombre === 'Cerrada');
    if (!cerrada)
      return sendResponse(null, "No existe el estado 'Cerrada'.", 400, resp);

    const confirmados = await confirmadosDe(actividad.id);
    for (const i of confirmados.filter(c => c.asistio === null))
      await repository.update({ asistio: false }, i.estudianteId, i.actividadId);

    await actividadRepository.update({ estadoId: cerrada.id }, actividad.id);

    const respuesta = await actividadRepository.findOne(actividad.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Cancelar la inscripción: si era confirmada, sube la primera persona de la lista de espera
const remove = async (req, resp, next) => {
  try {
    const inscripcion = await repository.findOne(req.params.estudianteId, req.params.actividadId);
    if (!inscripcion)
      return sendResponse(null, "No se encontró.", 404, resp);

    const respuesta = await repository.remove(inscripcion.estudianteId, inscripcion.actividadId);

    if (respuesta && inscripcion.estadoCupo === 'confirmado') {
      const primero = (await repository.findAll() ?? [])
        .filter(i => i.actividadId === inscripcion.actividadId && i.estadoCupo === 'espera')
        .sort((a, b) => new Date(a.fechaInscripcion) - new Date(b.fechaInscripcion))[0];
      if (primero)
        await repository.update({ estadoCupo: 'confirmado' }, primero.estudianteId, primero.actividadId);
    }

    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const sendResponse = (respuesta, message, errorCode, resp, successCode = 200) => {
  if (!respuesta)
    return resp.status(errorCode).json({ success: false, message });
  else
    return resp.status(successCode).json(respuesta);
}

const handleError = (error, resp, next) => {
  if (next) return next(error);
  console.error(error);
  return resp.status(500).json({ success: false, message: "Error interno del servidor." });
}

const controller = { findAll, findOne, findByActividad, findByEstudiante, create, marcarAsistencia, marcarTodos, cerrarAsistencia, remove }

export default controller;