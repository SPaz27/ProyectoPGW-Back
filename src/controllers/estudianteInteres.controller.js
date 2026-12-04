// .\src\controllers\estudianteInteres.controller.js
import repository from '../repositories/RepositoryEstudianteInteres.js'

const findAll = async (req, resp, next) => {
  try {
    const respuesta = await repository.findAll();
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// La clave es compuesta: /:estudianteId/:interesId
const findOne = async (req, resp, next) => {
  try {
    const respuesta = await repository.findOne(req.params.estudianteId, req.params.interesId);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const findByEstudiante = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())?.filter(ei => ei.estudianteId === Number(req.params.estudianteId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const create = async (req, resp, next) => {
  try {
    const { estudianteId, interesId } = req.body ?? {};

    if (!estudianteId || !interesId)
      return sendResponse(null, "El estudiante y el interés son obligatorios.", 400, resp);

    if (await repository.findOne(estudianteId, interesId))
      return sendResponse(null, "El estudiante ya tiene ese interés.", 400, resp);

    const respuesta = await repository.create({ estudianteId, interesId });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const remove = async (req, resp, next) => {
  try {
    const respuesta = await repository.remove(req.params.estudianteId, req.params.interesId);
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

const controller = { findAll, findOne, findByEstudiante, create, remove }

export default controller;