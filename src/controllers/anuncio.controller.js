// .\src\controllers\anuncio.controller.js
import repository from '../repositories/RepositoryAnuncio.js'

const MAX_TITULO = 120;
const MAX_CONTENIDO = 2000;
const VISIBILIDADES = ['miembros', 'cargos'];

const hoy = () => new Date().toLocaleDateString('en-CA');
const ahora = () => new Date().toLocaleTimeString('en-GB');

// Obligatorios: título, contenido (descripcion) y prioridad. La visibilidad es 'miembros' si no se envía
const validar = ({ titulo, descripcion, prioridadId, visibilidad = 'miembros' }) => {
  if (!titulo?.trim())
    return "El título es obligatorio.";
  if (titulo.trim().length > MAX_TITULO)
    return `El título admite máximo ${MAX_TITULO} caracteres.`;
  if (!descripcion?.trim())
    return "El contenido del anuncio es obligatorio.";
  if (descripcion.trim().length > MAX_CONTENIDO)
    return `El contenido admite máximo ${MAX_CONTENIDO} caracteres.`;
  if (!prioridadId)
    return "La prioridad es obligatoria.";
  if (!VISIBILIDADES.includes(visibilidad))
    return "La visibilidad debe ser 'miembros' o 'cargos'.";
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

const findByClub = async (req, resp, next) => {
  try {
    const respuesta = (await repository.findAll())?.filter(a => a.clubId === Number(req.params.clubId));
    return sendResponse(respuesta, "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// La fecha y la hora de publicación las pone el servidor
const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};
    const error = validar(payload);
    if (error) return sendResponse(null, error, 400, resp);

    if (!payload.clubId || !payload.autorId)
      return sendResponse(null, "El club y el autor son obligatorios.", 400, resp);

    const respuesta = await repository.create({
      titulo: payload.titulo.trim(),
      descripcion: payload.descripcion.trim(),
      fijarAnuncio: Boolean(payload.fijarAnuncio),
      visibilidad: payload.visibilidad ?? 'miembros',
      fechaPublicacion: hoy(),
      horaPublicacion: ahora(),
      clubId: payload.clubId,
      prioridadId: payload.prioridadId,
      autorId: payload.autorId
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
      titulo: payload.titulo.trim(),
      descripcion: payload.descripcion.trim(),
      fijarAnuncio: Boolean(payload.fijarAnuncio),
      visibilidad: payload.visibilidad ?? 'miembros',
      prioridadId: payload.prioridadId
    }, req.params.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(respuesta, "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Fijar o desfijar al inicio del tablón
const fijar = async (req, resp, next) => {
  try {
    const anuncio = await repository.findOne(req.params.id);
    if (!anuncio)
      return sendResponse(null, "No se encontró.", 404, resp);

    const actualizado = await repository.update({ fijarAnuncio: !anuncio.fijarAnuncio }, anuncio.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const respuesta = await repository.findOne(anuncio.id);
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

const controller = { findAll, findOne, findByClub, create, update, fijar, remove }

export default controller;