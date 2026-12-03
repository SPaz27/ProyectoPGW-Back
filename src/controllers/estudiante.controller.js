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

const findAll = async (req, resp) => {
  const respuesta = await repository.findAll();
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

const findOne = async (req, resp) => {
  const respuesta = await repository.findOne(req.params.id);
  return sendResponse(respuesta, "No se encontró.", 404, resp);
}

// El id del estudiante es el id de su usuario
const create = async (req, resp) => {
  const payload = req.body;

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
  return sendResponse(respuesta, "No se pudo crear.", 400, resp);
}

const update = async (req, resp) => {
  const payload = req.body;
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