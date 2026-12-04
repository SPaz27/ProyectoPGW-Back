// .\src\controllers\galeria.controller.js
import repository from '../repositories/RepositoryGaleria.js'

const MAX_GALERIA = 12;

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByClub = async (req, resp) => {
  const respuesta = await repository.findByClub(req.params.clubId);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const create = async (req, resp) => {
  const payload = req.body;

  if (!payload.imgGaleria?.trim() || !payload.clubId)
    return sendResponse(null, "La imagen y el club son obligatorios.", 400, resp);

  const delClub = (await repository.findAll() ?? []).filter(g => g.clubId === Number(payload.clubId));
  if (delClub.length >= MAX_GALERIA)
    return sendResponse(null, `La galería admite como máximo ${MAX_GALERIA} imágenes.`, 400, resp);

  const respuesta = await repository.create({
    imgGaleria: payload.imgGaleria.trim(),
    clubId: payload.clubId
  });
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

const update = async (req, resp) => {
  const payload = req.body;

  if (!payload.imgGaleria?.trim())
    return sendResponse(null, "La imagen es obligatoria.", 400, resp);

  const actualizado = await repository.update({ imgGaleria: payload.imgGaleria.trim() }, req.params.id);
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

const controller = { findAll, findOne, findByClub, create, update, remove }

export default controller;