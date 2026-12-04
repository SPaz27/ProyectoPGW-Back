// src/controllers/galeria.controller.js
import repository from '../repositories/RepositoryGaleria.js'

const MAX_GALERIA = 12;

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
    const respuesta = await repository.findByClub(req.params.clubId);
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};

    if (!payload.imgGaleria?.trim() || !payload.clubId)
      return sendResponse(null, "La imagen y el club son obligatorios.", 400, resp);

    const delClub = (await repository.findAll() ?? []).filter(g => g.clubId === Number(payload.clubId));
    if (delClub.length >= MAX_GALERIA)
      return sendResponse(null, `La galería admite como máximo ${MAX_GALERIA} imágenes.`, 400, resp);

    const respuesta = await repository.create({
      imgGaleria: payload.imgGaleria.trim(),
      clubId: payload.clubId
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const update = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};

    if (!payload.imgGaleria?.trim())
      return sendResponse(null, "La imagen es obligatoria.", 400, resp);

    const actualizado = await repository.update({ imgGaleria: payload.imgGaleria.trim() }, req.params.id);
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

const controller = { findAll, findOne, findByClub, create, update, remove }

export default controller;