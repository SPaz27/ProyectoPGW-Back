// .\src\controllers\usuario.controller.js
import repository from '../repositories/RepositoryUsuario.js'
import estudianteRepository from '../repositories/RepositoryEstudiante.js'
import estudianteInteresRepository from '../repositories/RepositoryEstudianteInteres.js'
import inscripcionRepository from '../repositories/RepositoryInscripcionActividad.js'

const DOMINIO_INSTITUCIONAL = '@aloe.ulima.edu.pe';
const MAX_MOTIVO = 500;

const hoy = () => new Date().toLocaleDateString('en-CA');

// Misma regla que el front: mínimo 8 caracteres, una mayúscula y un número
const passwordValida = (password) =>
  typeof password === 'string' && password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password);

// No se devuelve la contraseña al front
const sinPassword = (usuario) => {
  if (!usuario) return usuario;
  const { contrasenaHash, ...resto } = usuario.toJSON();
  return resto;
}

const findAll = async (req, resp, next) => {
  try {
    const respuesta = await repository.findAll();
    return sendResponse(respuesta?.map(sinPassword), "Error al consultar registros.", 500, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const findOne = async (req, resp, next) => {
  try {
    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(sinPassword(respuesta), "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Registro: obligatorios nombres, apellidos, correo institucional y contraseña.
// Opcionales: celular e intereses. La cuenta nace sin verificar y siempre como estudiante.
const create = async (req, resp, next) => {
  try {
    const { nombres, apellidos, correo, password, confirmar, celular, carreraId, ciclo, genero, interesIds } = req.body ?? {};

    if (!nombres?.trim() || !apellidos?.trim())
      return sendResponse(null, "Nombres y apellidos son obligatorios.", 400, resp);

    const correoLimpio = correo?.trim().toLowerCase() ?? '';
    if (!correoLimpio.endsWith(DOMINIO_INSTITUCIONAL))
      return sendResponse(null, `El correo debe terminar en ${DOMINIO_INSTITUCIONAL}`, 400, resp);

    if (!passwordValida(password))
      return sendResponse(null, "Mínimo 8 caracteres, con una mayúscula y un número.", 400, resp);

    if (confirmar !== undefined && password !== confirmar)
      return sendResponse(null, "Las contraseñas no coinciden.", 400, resp);

    if (!carreraId || !Number.isInteger(Number(ciclo)) || ciclo < 1 || ciclo > 10)
      return sendResponse(null, "Carrera y ciclo (1 a 10) son obligatorios.", 400, resp);

    if (!['M', 'F'].includes(genero))
      return sendResponse(null, "El género debe ser 'M' o 'F'.", 400, resp);

    if (await repository.findByCorreo(correoLimpio))
      return sendResponse(null, "El usuario ya existe.", 400, resp);

    const usuario = await repository.create({
      correo: correoLimpio,
      contrasenaHash: password,
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      celular: celular?.trim() || null,
      rolSistema: 'estudiante',
      verificado: false,
      bloqueado: false
    });
    if (!usuario)
      return sendResponse(null, "No se pudo crear.", 400, resp);

    const estudiante = await estudianteRepository.create({ id: usuario.id, carreraId, ciclo, genero });
    if (!estudiante) {
      await repository.remove(usuario.id);
      return sendResponse(null, "No se pudo crear el perfil de estudiante.", 400, resp);
    }

    if (Array.isArray(interesIds))
      for (const interesId of interesIds)
        await estudianteInteresRepository.create({ estudianteId: usuario.id, interesId });

    const respuesta = await repository.findOne(usuario.id);
    return sendResponse(sinPassword(respuesta), "No se pudo crear.", 400, resp, 201);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Mi cuenta (datos personales): nombres y apellidos obligatorios; celular opcional
const update = async (req, resp, next) => {
  try {
    const { nombres, apellidos, celular, carreraId, ciclo, interesIds } = req.body ?? {};
    const id = Number(req.params.id);

    if (!nombres?.trim() || !apellidos?.trim())
      return sendResponse(null, "Nombres y apellidos son obligatorios.", 400, resp);

    if (ciclo !== undefined && (!Number.isInteger(Number(ciclo)) || ciclo < 1 || ciclo > 10))
      return sendResponse(null, "El ciclo debe estar entre 1 y 10.", 400, resp);

    if (!(await repository.findOne(id)))
      return sendResponse(null, "No se encontró.", 404, resp);

    const actualizado = await repository.update({
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      celular: celular?.trim() || null
    }, id);
    if (!actualizado)
      return sendResponse(null, "No se pudo actualizar.", 400, resp);

    const cambiosEstudiante = {};
    if (carreraId) cambiosEstudiante.carreraId = carreraId;
    if (ciclo) cambiosEstudiante.ciclo = ciclo;
    if (Object.keys(cambiosEstudiante).length > 0)
      await estudianteRepository.update(cambiosEstudiante, id);

    // los intereses se reemplazan por la lista que llega
    if (Array.isArray(interesIds)) {
      const anteriores = (await estudianteInteresRepository.findAll() ?? []).filter(ei => ei.estudianteId === id);
      for (const ei of anteriores)
        await estudianteInteresRepository.remove(ei.estudianteId, ei.interesId);
      for (const interesId of interesIds)
        await estudianteInteresRepository.create({ estudianteId: id, interesId });
    }

    const respuesta = await repository.findOne(id);
    return sendResponse(sinPassword(respuesta), "No se encontró.", 404, resp);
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

// Los motivos distinguen los tres avisos que muestra el front
const login = async (req, resp, next) => {
  try {
    const { correo, password } = req.body ?? {};

    const usuario = correo && password
      ? await repository.findByCorreo(correo.trim().toLowerCase())
      : null;

    if (!usuario || usuario.contrasenaHash !== password)
      return resp.status(403).json({ success: false, motivo: 'credenciales', message: "Login incorrecto" });

    if (!usuario.verificado)
      return resp.status(403).json({ success: false, motivo: 'sin-verificar', message: "Verifica tu correo para ingresar." });

    if (usuario.bloqueado)
      return resp.status(403).json({ success: false, motivo: 'bloqueada', message: usuario.motivoBloqueo });

    return resp.status(200).json(sinPassword(usuario));
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Mi cuenta (contraseña): pide la contraseña actual
const cambiarPassword = async (req, resp, next) => {
  try {
    const { passwordActual, passwordNueva, confirmar } = req.body ?? {};

    const usuario = await repository.findOne(req.params.id);
    if (!usuario)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (!passwordValida(passwordNueva))
      return sendResponse(null, "La nueva contraseña necesita 8 caracteres, una mayúscula y un número.", 400, resp);

    if (passwordNueva !== confirmar)
      return sendResponse(null, "Las contraseñas no coinciden.", 400, resp);

    if (usuario.contrasenaHash !== passwordActual)
      return sendResponse(null, "La contraseña actual no es correcta.", 400, resp);

    const actualizado = await repository.update({ contrasenaHash: passwordNueva }, usuario.id);
    return sendResponse(actualizado && { success: true, message: "Contraseña actualizada." }, "No se pudo actualizar.", 400, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// Simula el clic en el enlace de verificación del correo
const verificarCorreo = async (req, resp, next) => {
  try {
    const actualizado = await repository.update({ verificado: true }, req.params.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se encontró.", 404, resp);

    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(sinPassword(respuesta), "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

// H7: bloquear una cuenta (motivo obligatorio); se cancelan sus inscripciones próximas
const bloquear = async (req, resp, next) => {
  try {
    const { motivo } = req.body ?? {};

    if (!motivo?.trim() || motivo.trim().length > MAX_MOTIVO)
      return sendResponse(null, `El motivo es obligatorio (máximo ${MAX_MOTIVO} caracteres).`, 400, resp);

    const cuenta = await repository.findOne(req.params.id);
    if (!cuenta)
      return sendResponse(null, "No se encontró.", 404, resp);

    if (cuenta.rolSistema === 'admin')
      return sendResponse(null, "No se puede bloquear una cuenta de administrador.", 400, resp);

    await repository.update({ bloqueado: true, motivoBloqueo: motivo.trim() }, cuenta.id);

    const proximas = (await inscripcionRepository.findAll() ?? [])
      .filter(i => i.estudianteId === cuenta.id && i.Actividad?.fecha >= hoy());
    for (const i of proximas)
      await inscripcionRepository.remove(i.estudianteId, i.actividadId);

    const respuesta = await repository.findOne(cuenta.id);
    return sendResponse(sinPassword(respuesta), "No se encontró.", 404, resp);
  } catch (error) {
    return handleError(error, resp, next);
  }
}

const desbloquear = async (req, resp, next) => {
  try {
    const { motivo } = req.body ?? {};

    if (!motivo?.trim() || motivo.trim().length > MAX_MOTIVO)
      return sendResponse(null, `El motivo es obligatorio (máximo ${MAX_MOTIVO} caracteres).`, 400, resp);

    const actualizado = await repository.update({ bloqueado: false, motivoBloqueo: null }, req.params.id);
    if (!actualizado || actualizado[0] === 0)
      return sendResponse(null, "No se encontró.", 404, resp);

    const respuesta = await repository.findOne(req.params.id);
    return sendResponse(sinPassword(respuesta), "No se encontró.", 404, resp);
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

const controller = { findAll, findOne, create, update, remove, login, cambiarPassword, verificarCorreo, bloquear, desbloquear }

export default controller;