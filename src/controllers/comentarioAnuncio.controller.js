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

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findByAnuncio = async (req, resp) => {
  const respuesta = (await repository.findAll())?.filter(c => c.anuncioId === Number(req.params.anuncioId));
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const create = async (req, resp) => {
  const payload = req.body;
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
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

// Solo el autor edita su comentario
const update = async (req, resp) => {
  const payload = req.body;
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

const controller = { findAll, findOne, findByAnuncio, create, update, remove }

export default controller;