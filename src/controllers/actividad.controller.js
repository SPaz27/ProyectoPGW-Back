// .\src\controllers\actividad.controller.js
import repository from '../repositories/RepositoryActividad.js'
import estadoRepository from '../repositories/RepositoryEstado.js'

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const HORA = /^\d{2}:\d{2}(:\d{2})?$/;

const hoy = () => new Date().toLocaleDateString('en-CA');

// "2026-09-18" -> "2026-2" (marzo a julio es el 1, agosto a diciembre es el 2)
const periodoDe = (fecha) => `${fecha.slice(0, 4)}-${Number(fecha.slice(5, 7)) <= 7 ? 1 : 2}`;

// Obligatorios: título, fecha, cupo (mínimo 1) y los datos que la tabla exige (horas, club, lugar, tipo y estado)
const validar = (payload, esNueva) => {
  if (!payload.titulo?.trim())
    return "El título es obligatorio.";
  if (!FECHA.test(payload.fecha ?? ''))
    return "La fecha es obligatoria (AAAA-MM-DD).";
  if (esNueva && payload.fecha < hoy())
    return "La fecha no puede ser anterior a hoy.";
  if (!Number.isInteger(Number(payload.cupoMaximo)) || Number(payload.cupoMaximo) < 1)
    return "El cupo debe ser al menos 1.";
  if (!HORA.test(payload.horaInicio ?? '') || !HORA.test(payload.horaFin ?? ''))
    return "La hora de inicio y la de fin son obligatorias (HH:MM).";
  if (!payload.clubId || !payload.lugarId || !payload.tipoId || !payload.estadoId)
    return "Club, lugar, tipo y estado son obligatorios.";
  return null;
}

// Opcionales: descripción, portada y si admite no miembros (por defecto false, igual que el modelo)
const datos = (payload) => ({
  titulo: payload.titulo.trim(),
  descripcion: payload.descripcion?.trim() || '',
  cupoMaximo: Number(payload.cupoMaximo),
  fecha: payload.fecha,
  horaInicio: payload.horaInicio,
  horaFin: payload.horaFin,
  periodo: payload.periodo?.trim() || periodoDe(payload.fecha),
  abiertaANoMiembros: typeof payload.abiertaANoMiembros === 'boolean' ? payload.abiertaANoMiembros : false,
  clubId: payload.clubId,
  lugarId: payload.lugarId,
  tipoId: payload.tipoId,
  estadoId: payload.estadoId,
  ...(payload.imgPortada !== undefined && { imgPortada: payload.imgPortada })
})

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

const findByClub = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())?.filter(a => a.clubId === Number(req.params.clubId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validar(payload, true);
    if (error) return sendResponse(null, error, 400, resp);

    const respuesta = await repository.create(datos(payload));
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const update = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validar(payload, false);
    if (error) return sendResponse(null, error, 400, resp);

    const actualizado = await repository.update(datos(payload), req.params.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Cancelar: el motivo es obligatorio
const cancelar = async (req, resp, next) => {
  try {
    const { motivo } = req.body ?? {};

    if (!motivo?.trim())
      return sendResponse(null, "El motivo de cancelación es obligatorio.", 400, resp);

    const actividad = await repository.findOne(req.params.id);
    if (!actividad)
      return sendResponse(null, "No se encontró.", 404, resp);

    const cancelada = (await estadoRepository.findAll() ?? []).find(e => e.nombre === 'Cancelada');
    if (!cancelada)
      return sendResponse(null, "No existe el estado 'Cancelada'.", 400, resp);

    const actualizado = await repository.update({
      estadoId: cancelada.id,
      motivoCancelacion: motivo.trim(),
      fechaCancelacion: hoy()
    }, actividad.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo cancelar.", 400, resp);

    const respuesta = await repository.findOne(actividad.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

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

const controller = { findAll, findOne, findByClub, create, update, cancelar, remove }

export default controller;