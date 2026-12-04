// .\src\controllers\estudiante.controller.js
import repository from '../repositories/RepositoryEstudiante.js'

const AVISOS = ['avisoCorreoNuevasActividades', 'avisoCorreoAvancesListaEspera', 'avisoCorreoResumenSemanalCartelera'];

// Obligatorios: carrera, ciclo (1 a 10) y género. Los avisos por correo son opcionales
const validar = ({ carreraId, ciclo, genero }) => {
  if (!carreraId || !Number.isInteger(Number(ciclo)) || ciclo < 1 || ciclo > 10)
    return "Carrera y ciclo (1 a 10) son obligatorios.";
  if (!['M', 'F'].includes(genero))
    return "El género debe ser 'M' o 'F'.";
  return null;
}

const soloAvisos = (payload) =>
  Object.fromEntries(AVISOS.filter(a => typeof payload[a] === 'boolean').map(a => [a, payload[a]]));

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

// El id del estudiante es el id de su usuario
const create = async (req, resp, next) => {
  try {
    const payload = req.body ?? {};

    if (!payload.id)
      return sendResponse(null, "El usuario es obligatorio.", 400, resp);

    const error = validar(payload);
    if (error) return sendResponse(null, error, 400, resp);

    const respuesta = await repository.create({
      id: payload.id,
      carreraId: payload.carreraId,
      ciclo: Number(payload.ciclo),
      genero: payload.genero,
      ...soloAvisos(payload)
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
      carreraId: payload.carreraId,
      ciclo: Number(payload.ciclo),
      genero: payload.genero,
      ...soloAvisos(payload)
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