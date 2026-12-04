// .\src\controllers\historialCambiosClub.controller.js
import repository from '../repositories/RepositoryHistorialCambiosClub.js'

const MAX_MOTIVO = 500;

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
    const respuesta = (await repository.findAll())?.filter(h => h.clubId === Number(req.params.clubId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Obligatorios: acción, club y usuario. El motivo es opcional (máximo 500). La fecha la pone el servidor
const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};

    if (!payload.accion?.trim() || !payload.clubId || !payload.usuarioId)
      return sendResponse(null, "La acción, el club y el usuario son obligatorios.", 400, resp);

    if (payload.motivo && payload.motivo.trim().length > MAX_MOTIVO)
      return sendResponse(null, `El motivo admite máximo ${MAX_MOTIVO} caracteres.`, 400, resp);

    const respuesta = await repository.create({
      accion: payload.accion.trim(),
      motivo: payload.motivo?.trim() || null,
      fechaCambio: new Date(),
      clubId: payload.clubId,
      usuarioId: payload.usuarioId
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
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

const controller = { findAll, findOne, findByClub, create, remove }

export default controller;