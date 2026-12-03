// .\src\controllers\estudianteInteres.controller.js
import repository from '../repositories/RepositoryEstudianteInteres.js'

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// La clave es compuesta: /:estudianteId/:interesId
const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.estudianteId, req.params.interesId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByEstudiante = async (req, resp) => {
  const respuesta = (await repository.findAll())?.filter(ei => ei.estudianteId === Number(req.params.estudianteId));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const create = async (req, resp) => {
  const { estudianteId, interesId } = req.body;

  if (!estudianteId || !interesId)
    return sendResponse(null, "El estudiante y el interés son obligatorios.", 400, resp);

  if (await repository.findOne(estudianteId, interesId))
    return sendResponse(null, "El estudiante ya tiene ese interés.", 400, resp);

  const respuesta = await repository.create({ estudianteId, interesId });
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

const remove = async (req, resp) => {
  const respuesta = await repository.remove(req.params.estudianteId, req.params.interesId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const sendResponse = (respuesta, menssage, errorCode, resp) => {
  if (!respuesta)
    return resp.status(errorCode).json({ success: false, menssage })
  else
    return resp.status(200).json(respuesta);
}

const controller = { findAll, findOne, findByEstudiante, create, remove }

export default controller;