// .\src\controllers\rolInterno.controller.js
import repository from '../repositories/RepositoryRolInterno.js'

const validar = ({ nombreM, nombreF, esUnico }) => {
  if (!nombreM?.trim() || !nombreF?.trim()) return "Los nombres masculino y femenino son obligatorios.";
  if (typeof esUnico !== 'boolean') return "Indica si el cargo es único (true/false).";
  return null;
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

const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validar(payload);
    if (error) return sendResponse(null, error, 400, resp);

    const respuesta = await repository.create({
      nombreM: payload.nombreM.trim(),
      nombreF: payload.nombreF.trim(),
      esUnico: payload.esUnico
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const update = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validar(payload);
    if (error) return sendResponse(null, error, 400, resp);

    const actualizado = await repository.update({
      nombreM: payload.nombreM.trim(),
      nombreF: payload.nombreF.trim(),
      esUnico: payload.esUnico
    }, req.params.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(req.params.id);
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

const controller = { findAll, findOne, create, update, remove }

export default controller;