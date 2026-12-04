// .\src\controllers\club.controller.js
import repository from '../repositories/RepositoryClub.js'
import historialRepository from '../repositories/RepositoryHistorialCambiosClub.js'
import actividadRepository from '../repositories/RepositoryActividad.js'
import estadoRepository from '../repositories/RepositoryEstado.js'
import membresiaRepository from '../repositories/RepositoryMembresia.js'

const MAX_DESCRIPCION = 160;
const MAX_MOTIVO = 500;
const ESTADOS = ['Activo', 'En receso', 'Inactivo'];
const MODALIDADES = ['abierto', 'aprobacion'];

const hoy = () => new Date().toLocaleDateString('en-CA');

// "Club de Ajedrez" -> "club-de-ajedrez" (sin tildes ni mayúsculas)
const normalizar = (texto) =>
  String(texto ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// El slug no se repite: club-de-ajedrez, club-de-ajedrez-2, ...
const slugLibre = (nombre, clubes) => {
  const base = normalizar(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'club';
  const usados = clubes.map(c => c.slug);
  let slug = base;
  for (let n = 2; usados.includes(slug); n++)
    slug = `${base}-${n}`;
  return slug;
}

// "Grupo de Teatro" -> "GT" (ignora de, del, la, las, el, los, y)
const sacarSiglas = (nombre) => {
  const conectores = ['de', 'del', 'la', 'las', 'el', 'los', 'y'];
  const palabras = nombre.trim().split(/\s+/).filter(p => !conectores.includes(p.toLowerCase()));
  if (palabras.length === 0) return nombre.trim().slice(0, 2).toUpperCase();
  if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase();
  return (palabras[0][0] + palabras[1][0]).toUpperCase();
}

const nombreRepetido = (nombre, clubes, idPropio) =>
  clubes.some(c => c.id !== idPropio && normalizar(c.nombre) === normalizar(nombre));

// Editar perfil: obligatorios nombre (mínimo 3), categoría, año, descripción corta, misión, correo y lugar. Instagram es opcional
const validarPerfil = (payload) => {
  const anio = String(payload.anioFundacion ?? '').trim();

  if (!payload.nombre?.trim())
    return "El nombre es obligatorio.";
  if (payload.nombre.trim().length < 3)
    return "El nombre debe tener al menos 3 caracteres.";
  if (!payload.categoriaId)
    return "Elige una categoría.";
  if (!/^\d{4}$/.test(anio))
    return "El año de fundación debe ser de 4 dígitos.";
  if (Number(anio) < 1900 || Number(anio) > new Date().getFullYear())
    return "El año de fundación debe estar entre 1900 y el año actual.";
  if (!payload.descripcionCorta?.trim())
    return "La descripción es obligatoria.";
  if (payload.descripcionCorta.length > MAX_DESCRIPCION)
    return `La descripción no puede pasar de ${MAX_DESCRIPCION} caracteres.`;
  if (!payload.mision?.trim())
    return "La misión es obligatoria.";
  if (!payload.correo?.trim())
    return "El correo es obligatorio.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.correo.trim()))
    return "Ingresa un correo válido.";
  if (payload.instagram?.trim() && !/^@[A-Za-z0-9._]+$/.test(payload.instagram.trim()))
    return "El Instagram debe empezar con @ y no tener espacios.";
  if (!payload.lugarHabitual?.trim())
    return "Indica dónde se reúne el club.";
  return null;
}

const registrarHistorial = (accion, motivo, clubId, usuarioId) =>
  historialRepository.create({ accion, motivo, fechaCambio: new Date(), clubId, usuarioId });

// Cancela las actividades publicadas del club (al pasar a receso, inactivo o suspendido)
const cancelarPublicadas = async (clubId, motivo) => {
  const estados = await estadoRepository.findAll() ?? [];
  const publicada = estados.find(e => e.nombre === 'Publicada');
  const cancelada = estados.find(e => e.nombre === 'Cancelada');
  if (!publicada || !cancelada) return;

  const publicadas = (await actividadRepository.findAll() ?? [])
    .filter(a => a.clubId === clubId && a.estadoId === publicada.id);
  for (const a of publicadas)
    await actividadRepository.update({ estadoId: cancelada.id, motivoCancelacion: motivo, fechaCancelacion: hoy() }, a.id);
}

const findAll = async (req, resp, next) => {
  try {
    const respuesta = await repository.findAll();
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const findOne = async (req, resp, next) => {
  try {
    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Para abrir el perfil público del club
const findBySlug = async (req, resp, next) => {
  try {
    const respuesta = await repository.findBySlug(req.params.slug);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Registrar club (Mis clubes): solo piden nombre y categoría. El resto se completa en Editar perfil.
// El club nace "En revisión" hasta que el administrador lo apruebe
const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const nombre = payload.nombre?.trim() ?? '';

    if (!nombre)
      return sendResponse(null, "El nombre es obligatorio.", 400, resp);
    if (nombre.length < 3)
      return sendResponse(null, "El nombre debe tener al menos 3 caracteres.", 400, resp);
    if (!payload.categoriaId)
      return sendResponse(null, "Elige una categoría.", 400, resp);

    const clubes = await repository.findAll() ?? [];
    if (nombreRepetido(nombre, clubes))
      return sendResponse(null, "Ya existe un club con ese nombre.", 400, resp);

    const respuesta = await repository.create({
      slug: slugLibre(nombre, clubes),
      nombre,
      siglas: sacarSiglas(nombre),
      estado: 'En revisión',
      anioFundacion: new Date().getFullYear(),
      descripcionCorta: '',
      descripcionLarga: '',
      mision: '',
      correo: '',
      instagram: '',
      lugarHabitual: '',
      modalidadIngreso: 'aprobacion',
      categoriaId: payload.categoriaId
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Editar perfil del club
const update = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validarPerfil(payload);
    if (error) return sendResponse(null, error, 400, resp);

    const club = await repository.findOne(req.params.id);
    if (!club)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (nombreRepetido(payload.nombre, await repository.findAll() ?? [], club.id))
      return sendResponse(null, "Ya existe un club con ese nombre.", 400, resp);

    const actualizado = await repository.update({
      nombre: payload.nombre.trim(),
      categoriaId: payload.categoriaId,
      anioFundacion: Number(payload.anioFundacion),
      descripcionCorta: payload.descripcionCorta.trim(),
      mision: payload.mision.trim(),
      correo: payload.correo.trim(),
      instagram: payload.instagram?.trim() || '',
      lugarHabitual: payload.lugarHabitual.trim(),
      ...(payload.descripcionLarga !== undefined && { descripcionLarga: payload.descripcionLarga.trim() }),
      ...(payload.imgPortada !== undefined && { imgPortada: payload.imgPortada }),
      ...(payload.imgPortadaAlt !== undefined && { imgPortadaAlt: payload.imgPortadaAlt }),
      ...(payload.imgLogotipo !== undefined && { imgLogotipo: payload.imgLogotipo })
    }, club.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(club.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Configuración (estado e ingreso). El motivo es obligatorio al pasar a receso o inactivo
const configurar = async (req, resp, next) => {
  try {
    const { estado, motivo, modalidadIngreso, aceptarNoMiembrosActividades, pedirMensajePresentacion, detalleIngreso, usuarioId } = req.body ?? {};

    if (!ESTADOS.includes(estado))
      return sendResponse(null, "El estado debe ser Activo, En receso o Inactivo.", 400, resp);
    if (!MODALIDADES.includes(modalidadIngreso))
      return sendResponse(null, "La modalidad de ingreso debe ser 'abierto' o 'aprobacion'.", 400, resp);
    if (typeof aceptarNoMiembrosActividades !== 'boolean' || typeof pedirMensajePresentacion !== 'boolean')
      return sendResponse(null, "Indica si acepta no miembros y si pide mensaje (true/false).", 400, resp);

    const club = await repository.findOne(req.params.id);
    if (!club)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (!ESTADOS.includes(club.estado))
      return sendResponse(null, `Un club en estado "${club.estado}" no se puede configurar desde aquí.`, 400, resp);

    const cambioEstado = estado !== club.estado;
    if (cambioEstado && estado !== 'Activo' && !motivo?.trim())
      return sendResponse(null, "Escribe el motivo del cambio de estado.", 400, resp);
    if (cambioEstado && !usuarioId)
      return sendResponse(null, "El usuario que realiza el cambio es obligatorio.", 400, resp);

    const actualizado = await repository.update({
      estado,
      modalidadIngreso,
      aceptarNoMiembrosActividades,
      pedirMensajePresentacion,
      detalleIngreso: detalleIngreso?.trim() || null
    }, club.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    if (cambioEstado) {
      if (estado !== 'Activo')
        await cancelarPublicadas(club.id, `Club en ${estado.toLowerCase()}: ${motivo.trim()}`);

      // Al pasar a inactivo se rechazan las solicitudes pendientes
      if (estado === 'Inactivo') {
        const pendientes = (await membresiaRepository.findAll() ?? [])
          .filter(m => m.clubId === club.id && m.tipoEstado === 'pendiente');
        for (const m of pendientes)
          await membresiaRepository.update({ tipoEstado: 'rechazada' }, m.estudianteId, m.clubId);
      }

      await registrarHistorial(`Cambio de estado a ${estado}`, motivo?.trim() || null, club.id, usuarioId);
    }

    const respuesta = await repository.findOne(club.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Administrador: aprobar o rechazar un registro, suspender o reactivar un club.
// El motivo es obligatorio y queda en el historial
const cambiarEstado = (accion, estadoNuevo, estadosPermitidos) => async (req, resp, next) => {
  try {
    const { motivo, usuarioId } = req.body ?? {};

    if (!motivo?.trim() || motivo.trim().length > MAX_MOTIVO)
      return sendResponse(null, `El motivo es obligatorio (máximo ${MAX_MOTIVO} caracteres).`, 400, resp);
    if (!usuarioId)
      return sendResponse(null, "El usuario que realiza el cambio es obligatorio.", 400, resp);

    const club = await repository.findOne(req.params.id);
    if (!club)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (!estadosPermitidos.includes(club.estado))
      return sendResponse(null, `No se puede aplicar esta acción a un club en estado "${club.estado}".`, 400, resp);

    const actualizado = await repository.update({ estado: estadoNuevo }, club.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    if (accion === 'suspension')
      await cancelarPublicadas(club.id, `Club suspendido por Bienestar Estudiantil: ${motivo.trim()}`);

    await registrarHistorial(accion, motivo.trim(), club.id, usuarioId);

    const respuesta = await repository.findOne(club.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const aprobar = cambiarEstado('aprobacion', 'Activo', ['En revisión']);
const rechazar = cambiarEstado('rechazo', 'Rechazado', ['En revisión']);
const suspender = cambiarEstado('suspension', 'Suspendido', ESTADOS);
const reactivar = cambiarEstado('reactivacion', 'Activo', ['Suspendido']);

const remove = async (req, resp, next) => {
  try {
    const respuesta = await repository.remove(req.params.id);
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

const controller = { findAll, findOne, findBySlug, create, update, configurar, aprobar, rechazar, suspender, reactivar, remove }

export default controller;