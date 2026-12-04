// .\src\controllers\comentarioAnuncio.controller.js
import repository from '../repositories/RepositoryComentarioAnuncio.js'

const MAX_COMENTARIO = 1000;

const validarContenido = (contenido) => {
  if (!contenido?.trim())
    return "El comentario no puede estar vacío.";
  if (contenido.trim().length > MAX_COMENTARIO)
    return `El comentario admite máximo ${MAX_COMENTARIO} caracteres.`;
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

const findByAnuncio = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())?.filter(c => c.anuncioId === Number(req.params.anuncioId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validarContenido(payload.contenido);
    if (error) return sendResponse(null, error, 400, resp);

    if (!payload.anuncioId || !payload.usuarioId)
      return sendResponse(null, "El anuncio y el usuario son obligatorios.", 400, resp);

    const respuesta = await repository.create({
      contenido: payload.contenido.trim(),
      fechaPublicacion: new Date(),
      anuncioId: payload.anuncioId,
      usuarioId: payload.usuarioId
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Solo el autor edita su comentario
const update = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validarContenido(payload.contenido);
    if (error) return sendResponse(null, error, 400, resp);

    const comentario = await repository.findOne(req.params.id);
    if (!comentario)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (comentario.usuarioId !== Number(payload.usuarioId))
      return sendResponse(null, "Solo el autor puede editar su comentario.", 403, resp);

    const actualizado = await repository.update({ contenido: payload.contenido.trim() }, comentario.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(comentario.id);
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

const controller = { findAll, findOne, findByAnuncio, create, update, remove }

export default controller;