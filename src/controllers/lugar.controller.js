// .\src\controllers\lugar.controller.js
import repository from '../repositories/RepositoryLugar.js'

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

  if (!payload.nombre?.trim())
    return sendResponse(null, "El nombre es obligatorio.", 400, resp);

  // pabellonId es opcional (hay lugares fuera de un pabellón)
  const respuesta = await repository.create({
    nombre: payload.nombre.trim(),
    pabellonId: payload.pabellonId ?? null
  });
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

const update = async (req, resp) => {
  const payload = req.body;

  if (!payload.nombre?.trim())
    return sendResponse(null, "El nombre es obligatorio.", 400, resp);

  const actualizado = await repository.update({
    nombre: payload.nombre.trim(),
    pabellonId: payload.pabellonId ?? null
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