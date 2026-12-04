// .\src\controllers\tokenRestablecimiento.controller.js
import repository from '../repositories/RepositoryTokenRestablecimiento.js'
import usuarioRepository from '../repositories/RepositoryUsuario.js'

const MINUTOS_EXPIRACION = 60;

// Misma regla que el registro: mínimo 8 caracteres, una mayúscula y un número
const passwordValida = (password) =>
  typeof password === 'string' && password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password);

const generarToken = () =>
  Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Date.now().toString(36);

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

// Paso 1 de "Recuperar contraseña": solo se pide el correo. No se revela si la cuenta existe
const create = async (req, resp, next) => {
  try {
    const correo = req.body?.correo?.trim().toLowerCase();

    if (!correo)
      return sendResponse(null, "Ingresa tu correo institucional.", 400, resp);

    const usuario = await usuarioRepository.findByCorreo(correo);
    if (!usuario)
      return resp.status(200).json({ success: true, message: "Si el correo existe, enviamos el enlace." });

    const ahora = new Date();
    const respuesta = await repository.create({
      token: generarToken(),
      fechaCreacion: ahora,
      fechaExpiracion: new Date(ahora.getTime() + MINUTOS_EXPIRACION * 60 * 1000),
      utilizado: false,
      usuarioId: usuario.id
    });
    return sendResponse(respuesta, "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Paso 3: contraseña nueva con el token del enlace
const restablecer = async (req, resp, next) => {
  try {
    const { token, passwordNueva, confirmar } = req.body ?? {};

    if (!token)
      return sendResponse(null, "Falta el token del enlace.", 400, resp);

    if (!passwordValida(passwordNueva))
      return sendResponse(null, "La contraseña debe tener mínimo 8 caracteres, con una mayúscula y un número.", 400, resp);

    if (passwordNueva !== confirmar)
      return sendResponse(null, "Las contraseñas no coinciden.", 400, resp);

    const registro = await repository.findByToken(token);
    if (!registro || registro.utilizado || new Date(registro.fechaExpiracion) < new Date())
      return sendResponse(null, "El enlace no es válido o ya expiró.", 400, resp);

    const actualizado = await usuarioRepository.update({ contrasenaHash: passwordNueva }, registro.usuarioId);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    await repository.update({ utilizado: true }, registro.id);
    return sendResponse({ success: true, message: "Contraseña actualizada." }, "No se pudo actualizar.", 400, resp);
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

const controller = { findAll, findOne, create, restablecer, remove }

export default controller;