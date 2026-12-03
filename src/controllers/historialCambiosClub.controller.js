// .\src\controllers\historialCambiosClub.controller.js
import repository from '../repositories/RepositoryHistorialCambiosClub.js'

const MAX_MOTIVO = 500;

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByClub = async (req, resp) => {
  const respuesta = (await repository.findAll())?.filter(h => h.clubId === Number(req.params.clubId));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// Obligatorios: acción, club y usuario. El motivo es opcional (máximo 500). La fecha la pone el servidor
const create = async (req, resp) => {
  const payload = req.body;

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
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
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

const controller = { findAll, findOne, findByClub, create, remove }

export default controller;