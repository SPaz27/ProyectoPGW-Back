// .\src\controllers\rolInterno.controller.js
import repository from '../repositories/RepositoryRolInterno.js'

const validar = ({ nombreM, nombreF, esUnico }) => {
  if (!nombreM?.trim() || !nombreF?.trim()) return "Los nombres masculino y femenino son obligatorios.";
  if (typeof esUnico !== 'boolean') return "Indica si el cargo es único (true/false).";
  return null;
}

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const create = async (req, resp) => {
  const payload = req.body;
  const error = validar(payload);
  if (error) return sendResponse(null, error, 400, resp);

  const respuesta = await repository.create({
    nombreM: payload.nombreM.trim(),
    nombreF: payload.nombreF.trim(),
    esUnico: payload.esUnico
  });
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

const update = async (req, resp) => {
  const payload = req.body;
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
}

const remove = async (req, resp) => {
  const respuesta = await repository.remove(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const sendResponse = (respuesta, menssage, errorCode, resp) => {
  if (!respuesta)
    return resp.status(errorCode).json({ success: false, menssage })
  else
    return resp.status(200).json(respuesta);
}

const controller = { findAll, findOne, create, update, remove }

export default controller;