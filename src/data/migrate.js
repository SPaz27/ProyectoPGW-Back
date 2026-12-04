import sequelize from "../config/database.js"
import { Actividad, Anuncio, Carrera, Categoria, Club, ComentarioAnuncio, Estado, Estudiante, EstudianteInteres, InscripcionActividad, Interes, Lugar, Membresia, Pabellon, Prioridad, RolInterno, Tipo, Usuario } from '../models/relaciones.js'

const carreras = [
  { id: 1, nombre: 'Administración' },
  { id: 2, nombre: 'Arquitectura' },
  { id: 3, nombre: 'Comunicación' },
  { id: 4, nombre: 'Derecho' },
  { id: 5, nombre: 'Economía' },
  { id: 6, nombre: 'Ingeniería Civil' },
  { id: 7, nombre: 'Ingeniería Electrónica' },
  { id: 8, nombre: 'Ingeniería Industrial' },
  { id: 9, nombre: 'Ingeniería Mecatrónica' },
  { id: 10, nombre: 'Ingeniería de Sistemas' },
  { id: 11, nombre: 'Marketing' },
  { id: 12, nombre: 'Psicología' }
];

const intereses = [
  { id: 1, nombre: 'Arte' },
  { id: 2, nombre: 'Deportes' },
  { id: 3, nombre: 'Fotografía' },
  { id: 4, nombre: 'Música' },
  { id: 5, nombre: 'Tecnología' }
];

const categorias = [
  { id: 1, nombre: 'Cultura' },
  { id: 2, nombre: 'Deportes' },
  { id: 3, nombre: 'Tecnología' },
  { id: 4, nombre: 'Social' },
  { id: 5, nombre: 'Académico' },
  { id: 6, nombre: 'Arte' }
];

const pabellones = [
  { id: 1, nombre: 'Complejo Deportivo Mayorazgo' },
  { id: 2, nombre: 'Pabellón B, 2.° piso' },
  { id: 3, nombre: 'Pabellón H, 2.° piso' },
  { id: 4, nombre: 'Pabellón N, 1.er piso' },
  { id: 5, nombre: 'Pabellón Q, 1.er piso' },
  { id: 6, nombre: 'Punto de encuentro frente a la biblioteca' },
  { id: 7, nombre: 'Salida en bus desde la puerta 1' }
];

const lugares = [
  { id: 1, nombre: 'Laboratorio H-210', pabellonId: 3 },
  { id: 2, nombre: 'Coliseo', pabellonId: 1 },
  { id: 3, nombre: 'Explanada central', pabellonId: 6 },
  { id: 4, nombre: 'Sala de ensayo N-002', pabellonId: 4 },
  { id: 5, nombre: 'Planta industrial en Ate', pabellonId: 7 },
  { id: 6, nombre: 'Auditorio Q-101', pabellonId: 5 },
  { id: 7, nombre: 'Auditorio B', pabellonId: 2 }
];

const tipos = [
  { id: 1, nombre: 'Charla' },
  { id: 2, nombre: 'Competencia' },
  { id: 3, nombre: 'Ensayo' },
  { id: 4, nombre: 'Presentación' },
  { id: 5, nombre: 'Salida' },
  { id: 6, nombre: 'Taller' },
  { id: 7, nombre: 'Visita' }
];

const estados = [
  { id: 1, nombre: 'Borrador' },
  { id: 2, nombre: 'Publicada' },
  { id: 3, nombre: 'Cerrada' },
  { id: 4, nombre: 'Cancelada' }
];

const prioridades = [
  { id: 1, nombre: 'Alta' },
  { id: 2, nombre: 'Media' },
  { id: 3, nombre: 'Informativo' }
];

const rolesInternos = [
  { id: 1, nombreM: 'Presidente', nombreF: 'Presidenta', esUnico: true },
  { id: 2, nombreM: 'Vicepresidente', nombreF: 'Vicepresidenta', esUnico: true },
  { id: 3, nombreM: 'Coordinador de actividades', nombreF: 'Coordinadora de actividades', esUnico: false },
  { id: 4, nombreM: 'Tesorero', nombreF: 'Tesorera', esUnico: false },
  { id: 5, nombreM: 'Miembro', nombreF: 'Miembro', esUnico: false }
];

const usuarios = [
  { id: 1, correo: 'camila@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Camila', apellidos: 'Andrade Quispe', celular: '987 654 321', rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 2, correo: 'luis@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Luis', apellidos: 'Mendoza Ríos', celular: null, rolSistema: 'directiva', verificado: true, bloqueado: false },
  { id: 3, correo: 'admin@ulima.edu.pe', contrasenaHash: '123', nombres: 'Bienestar', apellidos: 'Estudiantil', celular: null, rolSistema: 'admin', verificado: true, bloqueado: false },
  { id: 4, correo: 'andrea@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Andrea', apellidos: 'Salas Paredes', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 5, correo: 'renzo@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Renzo', apellidos: 'Palomino Vargas', celular: null, rolSistema: 'directiva', verificado: true, bloqueado: false },
  { id: 6, correo: 'diego@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Diego', apellidos: 'Farfán Solís', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 7, correo: 'valeria@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Valeria', apellidos: 'Ttito Paredes', celular: null, rolSistema: 'directiva', verificado: true, bloqueado: false },
  { id: 8, correo: 'ana@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Ana Lucía', apellidos: 'Ccahuana', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 9, correo: 'milagros@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Milagros', apellidos: 'Huamán Loayza', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 10, correo: 'sebastian@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Sebastián', apellidos: 'Ríos Ayala', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 11, correo: 'alvaro@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Álvaro', apellidos: 'Núñez Chávez', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 12, correo: 'fiorella@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Fiorella', apellidos: 'Ramos Quiroz', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 13, correo: 'bruno@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Bruno', apellidos: 'Cárdenas Ocampo', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 14, correo: 'kiara@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Kiara', apellidos: 'Bellido Aguirre', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 15, correo: 'marco@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Marco', apellidos: 'Quiñones Salas', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 16, correo: 'nicole@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Nicole', apellidos: 'Ramírez Chumpitaz', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 17, correo: 'ivan@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Iván', apellidos: 'Chávez Mamani', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 18, correo: 'jorge@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Jorge', apellidos: 'Mendoza Rivas', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 19, correo: 'lucero@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Lucero', apellidos: 'Vásquez Neyra', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 20, correo: 'piero@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Piero', apellidos: 'Salazar Gómez', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 21, correo: 'daniela@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Daniela', apellidos: 'Paredes Quispe', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 22, correo: 'mateo@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Mateo', apellidos: 'Cornejo Ibáñez', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 23, correo: 'gustavo@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Gustavo', apellidos: 'Alva Mori', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 24, correo: 'rocio@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Rocío', apellidos: 'Tello Barrios', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 25, correo: 'sofia@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Sofía', apellidos: 'Aguilar Laos', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 26, correo: 'lucia@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Lucía', apellidos: 'Ponce Valdivia', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 27, correo: 'gabriel@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Gabriel', apellidos: 'Torres Huamán', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 28, correo: 'mariana@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Mariana', apellidos: 'Rojas Delgado', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 29, correo: 'joaquin@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Joaquín', apellidos: 'Vega Salinas', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 30, correo: 'carla@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Carla', apellidos: 'Benavides Soto', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 31, correo: 'alberto@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Alberto', apellidos: 'Quispe Mayta', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 32, correo: 'fernanda@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Fernanda', apellidos: 'Castillo Ruiz', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 33, correo: 'rodrigo@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Rodrigo', apellidos: 'Paz Cárdenas', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 34, correo: 'antonella@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Antonella', apellidos: 'Flores Gálvez', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 35, correo: 'nicolas@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Nicolás', apellidos: 'Herrera Lazo', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 36, correo: 'paula@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Paula', apellidos: 'Zúñiga Montes', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 37, correo: 'tomas@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Tomás', apellidos: 'Rivera Acosta', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 38, correo: 'isabella@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Isabella', apellidos: 'Campos Ugarte', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 39, correo: 'martin@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Martín', apellidos: 'Lozano Rengifo', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 40, correo: 'renata@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Renata', apellidos: 'Aguirre Polo', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false },
  { id: 41, correo: 'emilio@aloe.ulima.edu.pe', contrasenaHash: '123', nombres: 'Emilio', apellidos: 'Sánchez Cueto', celular: null, rolSistema: 'estudiante', verificado: true, bloqueado: false }
];

const estudiantes = [
  { id: 1, carreraId: 8, ciclo: 8, genero: 'F' },
  { id: 2, carreraId: 10, ciclo: 9, genero: 'M' },
  { id: 4, carreraId: 3, ciclo: 5, genero: 'F' },
  { id: 5, carreraId: 1, ciclo: 7, genero: 'M' },
  { id: 6, carreraId: 8, ciclo: 4, genero: 'M' },
  { id: 7, carreraId: 4, ciclo: 8, genero: 'F' },
  { id: 8, carreraId: 10, ciclo: 6, genero: 'F' },
  { id: 9, carreraId: 3, ciclo: 5, genero: 'F' },
  { id: 10, carreraId: 7, ciclo: 7, genero: 'M' },
  { id: 11, carreraId: 9, ciclo: 8, genero: 'M' },
  { id: 12, carreraId: 10, ciclo: 6, genero: 'F' },
  { id: 13, carreraId: 8, ciclo: 4, genero: 'M' },
  { id: 14, carreraId: 4, ciclo: 3, genero: 'F' },
  { id: 15, carreraId: 10, ciclo: 5, genero: 'M' },
  { id: 16, carreraId: 12, ciclo: 6, genero: 'F' },
  { id: 17, carreraId: 5, ciclo: 4, genero: 'M' },
  { id: 18, carreraId: 10, ciclo: 7, genero: 'M' },
  { id: 19, carreraId: 3, ciclo: 9, genero: 'F' },
  { id: 20, carreraId: 7, ciclo: 6, genero: 'M' },
  { id: 21, carreraId: 1, ciclo: 5, genero: 'F' },
  { id: 22, carreraId: 9, ciclo: 8, genero: 'M' },
  { id: 23, carreraId: 8, ciclo: 7, genero: 'M' },
  { id: 24, carreraId: 4, ciclo: 4, genero: 'F' },
  { id: 25, carreraId: 5, ciclo: 3, genero: 'F' },
  { id: 26, carreraId: 12, ciclo: 5, genero: 'F' },
  { id: 27, carreraId: 6, ciclo: 6, genero: 'M' },
  { id: 28, carreraId: 5, ciclo: 4, genero: 'F' },
  { id: 29, carreraId: 4, ciclo: 7, genero: 'M' },
  { id: 30, carreraId: 11, ciclo: 3, genero: 'F' },
  { id: 31, carreraId: 8, ciclo: 8, genero: 'M' },
  { id: 32, carreraId: 3, ciclo: 5, genero: 'F' },
  { id: 33, carreraId: 2, ciclo: 6, genero: 'M' },
  { id: 34, carreraId: 1, ciclo: 4, genero: 'F' },
  { id: 35, carreraId: 10, ciclo: 7, genero: 'M' },
  { id: 36, carreraId: 12, ciclo: 3, genero: 'F' },
  { id: 37, carreraId: 7, ciclo: 6, genero: 'M' },
  { id: 38, carreraId: 4, ciclo: 5, genero: 'F' },
  { id: 39, carreraId: 5, ciclo: 8, genero: 'M' },
  { id: 40, carreraId: 8, ciclo: 4, genero: 'F' },
  { id: 41, carreraId: 1, ciclo: 7, genero: 'M' }
];

const estudianteIntereses = [
  { estudianteId: 1, interesId: 5 },
  { estudianteId: 1, interesId: 3 },
  { estudianteId: 2, interesId: 5 },
  { estudianteId: 4, interesId: 4 },
  { estudianteId: 5, interesId: 4 },
  { estudianteId: 6, interesId: 2 },
  { estudianteId: 7, interesId: 2 },
  { estudianteId: 8, interesId: 5 },
  { estudianteId: 8, interesId: 2 },
  { estudianteId: 9, interesId: 2 },
  { estudianteId: 9, interesId: 1 },
  { estudianteId: 10, interesId: 5 },
  { estudianteId: 10, interesId: 2 },
  { estudianteId: 11, interesId: 5 },
  { estudianteId: 11, interesId: 2 },
  { estudianteId: 12, interesId: 5 },
  { estudianteId: 12, interesId: 3 },
  { estudianteId: 13, interesId: 2 },
  { estudianteId: 14, interesId: 2 },
  { estudianteId: 14, interesId: 1 },
  { estudianteId: 15, interesId: 2 },
  { estudianteId: 15, interesId: 5 },
  { estudianteId: 16, interesId: 2 },
  { estudianteId: 16, interesId: 3 },
  { estudianteId: 17, interesId: 2 },
  { estudianteId: 18, interesId: 5 },
  { estudianteId: 18, interesId: 2 },
  { estudianteId: 19, interesId: 3 },
  { estudianteId: 19, interesId: 2 },
  { estudianteId: 20, interesId: 5 },
  { estudianteId: 20, interesId: 2 },
  { estudianteId: 21, interesId: 3 },
  { estudianteId: 21, interesId: 2 },
  { estudianteId: 22, interesId: 5 },
  { estudianteId: 22, interesId: 2 },
  { estudianteId: 23, interesId: 5 },
  { estudianteId: 23, interesId: 2 },
  { estudianteId: 24, interesId: 3 },
  { estudianteId: 24, interesId: 2 },
  { estudianteId: 25, interesId: 2 },
  { estudianteId: 26, interesId: 2 },
  { estudianteId: 27, interesId: 2 },
  { estudianteId: 28, interesId: 2 },
  { estudianteId: 29, interesId: 2 },
  { estudianteId: 30, interesId: 2 },
  { estudianteId: 31, interesId: 2 },
  { estudianteId: 32, interesId: 2 },
  { estudianteId: 33, interesId: 2 },
  { estudianteId: 34, interesId: 2 },
  { estudianteId: 35, interesId: 2 },
  { estudianteId: 36, interesId: 2 },
  { estudianteId: 37, interesId: 2 },
  { estudianteId: 38, interesId: 2 },
  { estudianteId: 39, interesId: 2 },
  { estudianteId: 40, interesId: 2 },
  { estudianteId: 41, interesId: 2 }
];

const clubes = [
  { id: 1, slug: 'robotica', nombre: 'Club de Robótica', siglas: 'RB', estado: 'Activo', anioFundacion: 2016, descripcionCorta: 'Diseñamos, construimos y programamos robots para competencias nacionales.', descripcionLarga: 'Diseñamos, construimos y programamos robots para competencias nacionales.', mision: 'Promover tecnología en la comunidad universitaria.', correo: 'robotica@aloe.ulima.edu.pe', instagram: '@robotica.ulima', lugarHabitual: 'Campus Universidad de Lima', imgPortadaAlt: 'Robot construido por el Club de Robótica', destacado: true, modalidadIngreso: 'aprobacion', aceptarNoMiembrosActividades: false, pedirMensajePresentacion: true, detalleIngreso: null, categoriaId: 3 },
  { id: 2, slug: 'tuna-universitaria', nombre: 'Tuna Universitaria', siglas: 'TU', estado: 'Activo', anioFundacion: 2017, descripcionCorta: 'Música, tradición y serenatas con la estudiantina más antigua del campus.', descripcionLarga: 'Música, tradición y serenatas con la estudiantina más antigua del campus.', mision: 'Promover cultura en la comunidad universitaria.', correo: 'tuna-universitaria@aloe.ulima.edu.pe', instagram: '@tunauniversitaria.ulima', lugarHabitual: 'Campus Universidad de Lima', imgPortadaAlt: 'Instrumentos de cuerda de la Tuna Universitaria', destacado: true, modalidadIngreso: 'abierto', aceptarNoMiembrosActividades: false, pedirMensajePresentacion: false, detalleIngreso: 'Los ensayos son martes y jueves de 18:00 a 20:00 en la Sala de ensayo N-002. La asistencia se registra en cada actividad.', categoriaId: 1 },
  { id: 3, slug: 'voleibol', nombre: 'Club de Voleibol', siglas: 'VB', estado: 'Activo', anioFundacion: 2018, descripcionCorta: 'Entrenamientos semanales y torneos internos e interuniversitarios.', descripcionLarga: 'Entrenamientos semanales y torneos internos e interuniversitarios.', mision: 'Promover deportes en la comunidad universitaria.', correo: 'voleibol@aloe.ulima.edu.pe', instagram: '@voleibol.ulima', lugarHabitual: 'Campus Universidad de Lima', imgPortadaAlt: 'Balón de voleibol sobre la cancha', destacado: true, modalidadIngreso: 'abierto', aceptarNoMiembrosActividades: false, pedirMensajePresentacion: false, detalleIngreso: 'Los entrenamientos son lunes y viernes de 7:00 a 9:00 en el Coliseo. La asistencia se registra en cada actividad.', categoriaId: 2 },
  { id: 4, slug: 'teatro', nombre: 'Grupo de Teatro', siglas: 'GT', estado: 'Activo', anioFundacion: 2019, descripcionCorta: 'Montajes, improvisación y talleres de expresión escénica cada ciclo.', descripcionLarga: 'Montajes, improvisación y talleres de expresión escénica cada ciclo.', mision: 'Promover arte en la comunidad universitaria.', correo: 'teatro@aloe.ulima.edu.pe', instagram: '@teatro.ulima', lugarHabitual: 'Campus Universidad de Lima', imgPortadaAlt: 'Máscaras de teatro sobre el escenario', destacado: true, modalidadIngreso: 'abierto', aceptarNoMiembrosActividades: false, pedirMensajePresentacion: false, detalleIngreso: 'Los talleres son lunes y miércoles de 17:00 a 19:00 en el Auditorio B. La asistencia se registra en cada actividad.', categoriaId: 6 },
  { id: 5, slug: 'fotografia', nombre: 'Club de Fotografía', siglas: 'FT', estado: 'Activo', anioFundacion: 2020, descripcionCorta: 'Salidas fotográficas, revelado y exposiciones abiertas a la comunidad.', descripcionLarga: 'Salidas fotográficas, revelado y exposiciones abiertas a la comunidad.', mision: 'Promover arte en la comunidad universitaria.', correo: 'fotografia@aloe.ulima.edu.pe', instagram: '@fotografia.ulima', lugarHabitual: 'Campus Universidad de Lima', imgPortadaAlt: 'Cámara fotográfica del Club de Fotografía', destacado: false, modalidadIngreso: 'abierto', aceptarNoMiembrosActividades: false, pedirMensajePresentacion: false, detalleIngreso: 'Las salidas fotográficas son los sábados de 9:00 a 12:00. Basta con una cámara o tu celular. La asistencia se registra en cada actividad.', categoriaId: 6 }
];

const membresias = [
  { estudianteId: 1, clubId: 1, tipoEstado: 'miembro', rolInternoId: 3, esDirectiva: true, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-12', fechaIngreso: '2026-04-12' },
  { estudianteId: 1, clubId: 5, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-08-03', fechaIngreso: '2026-08-03' },
  { estudianteId: 1, clubId: 3, tipoEstado: 'pendiente', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-09-02', fechaIngreso: null },
  { estudianteId: 1, clubId: 4, tipoEstado: 'rechazada', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-08-21', fechaIngreso: null },
  { estudianteId: 2, clubId: 1, tipoEstado: 'miembro', rolInternoId: 1, esDirectiva: true, esClubPrincipal: true, mensajePresentacion: null, fechaSolicitud: '2026-04-12', fechaIngreso: '2026-04-12' },
  { estudianteId: 2, clubId: 4, tipoEstado: 'miembro', rolInternoId: 1, esDirectiva: true, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-03-18', fechaIngreso: '2026-03-18' },
  { estudianteId: 5, clubId: 2, tipoEstado: 'miembro', rolInternoId: 1, esDirectiva: true, esClubPrincipal: true, mensajePresentacion: null, fechaSolicitud: '2026-03-20', fechaIngreso: '2026-03-20' },
  { estudianteId: 4, clubId: 2, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-14', fechaIngreso: '2026-05-14' },
  { estudianteId: 7, clubId: 3, tipoEstado: 'miembro', rolInternoId: 1, esDirectiva: true, esClubPrincipal: true, mensajePresentacion: null, fechaSolicitud: '2026-03-16', fechaIngreso: '2026-03-16' },
  { estudianteId: 6, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-02', fechaIngreso: '2026-06-02' },
  { estudianteId: 8, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-02', fechaIngreso: '2026-04-02' },
  { estudianteId: 8, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-20', fechaIngreso: '2026-04-20' },
  { estudianteId: 9, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-05', fechaIngreso: '2026-04-05' },
  { estudianteId: 10, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-08', fechaIngreso: '2026-04-08' },
  { estudianteId: 10, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-02', fechaIngreso: '2026-05-02' },
  { estudianteId: 11, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-10', fechaIngreso: '2026-04-10' },
  { estudianteId: 11, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-06', fechaIngreso: '2026-05-06' },
  { estudianteId: 12, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-12', fechaIngreso: '2026-04-12' },
  { estudianteId: 12, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-15', fechaIngreso: '2026-04-15' },
  { estudianteId: 13, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-10', fechaIngreso: '2026-05-10' },
  { estudianteId: 14, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-12', fechaIngreso: '2026-05-12' },
  { estudianteId: 15, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-15', fechaIngreso: '2026-05-15' },
  { estudianteId: 16, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-18', fechaIngreso: '2026-05-18' },
  { estudianteId: 16, clubId: 5, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-22', fechaIngreso: '2026-04-22' },
  { estudianteId: 17, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-01', fechaIngreso: '2026-06-01' },
  { estudianteId: 18, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-03', fechaIngreso: '2026-04-03' },
  { estudianteId: 18, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-25', fechaIngreso: '2026-04-25' },
  { estudianteId: 19, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-06', fechaIngreso: '2026-04-06' },
  { estudianteId: 19, clubId: 5, tipoEstado: 'miembro', rolInternoId: 1, esDirectiva: true, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-03-10', fechaIngreso: '2026-03-10' },
  { estudianteId: 20, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-09', fechaIngreso: '2026-04-09' },
  { estudianteId: 20, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-28', fechaIngreso: '2026-04-28' },
  { estudianteId: 21, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-11', fechaIngreso: '2026-04-11' },
  { estudianteId: 21, clubId: 5, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-18', fechaIngreso: '2026-04-18' },
  { estudianteId: 22, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-14', fechaIngreso: '2026-04-14' },
  { estudianteId: 22, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-16', fechaIngreso: '2026-04-16' },
  { estudianteId: 23, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-17', fechaIngreso: '2026-04-17' },
  { estudianteId: 23, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-19', fechaIngreso: '2026-04-19' },
  { estudianteId: 24, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-21', fechaIngreso: '2026-04-21' },
  { estudianteId: 24, clubId: 5, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-23', fechaIngreso: '2026-04-23' },
  { estudianteId: 25, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-20', fechaIngreso: '2026-05-20' },
  { estudianteId: 6, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-04', fechaIngreso: '2026-05-04' },
  { estudianteId: 9, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-07', fechaIngreso: '2026-05-07' },
  { estudianteId: 4, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-09', fechaIngreso: '2026-05-09' },
  { estudianteId: 19, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-11', fechaIngreso: '2026-05-11' },
  { estudianteId: 21, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-13', fechaIngreso: '2026-05-13' },
  { estudianteId: 24, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-16', fechaIngreso: '2026-05-16' },
  { estudianteId: 25, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-19', fechaIngreso: '2026-05-19' },
  { estudianteId: 16, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-21', fechaIngreso: '2026-05-21' },
  { estudianteId: 13, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-23', fechaIngreso: '2026-05-23' },
  { estudianteId: 15, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-25', fechaIngreso: '2026-05-25' },
  { estudianteId: 17, clubId: 1, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-27', fechaIngreso: '2026-05-27' },
  { estudianteId: 14, clubId: 4, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-04-30', fechaIngreso: '2026-04-30' },
  { estudianteId: 25, clubId: 4, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-05-02', fechaIngreso: '2026-05-02' },
  { estudianteId: 26, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-03', fechaIngreso: '2026-06-03' },
  { estudianteId: 27, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-04', fechaIngreso: '2026-06-04' },
  { estudianteId: 28, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-05', fechaIngreso: '2026-06-05' },
  { estudianteId: 29, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-06', fechaIngreso: '2026-06-06' },
  { estudianteId: 30, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-08', fechaIngreso: '2026-06-08' },
  { estudianteId: 31, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-09', fechaIngreso: '2026-06-09' },
  { estudianteId: 32, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-10', fechaIngreso: '2026-06-10' },
  { estudianteId: 33, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-12', fechaIngreso: '2026-06-12' },
  { estudianteId: 34, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-15', fechaIngreso: '2026-06-15' },
  { estudianteId: 35, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-17', fechaIngreso: '2026-06-17' },
  { estudianteId: 36, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-19', fechaIngreso: '2026-06-19' },
  { estudianteId: 37, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-22', fechaIngreso: '2026-06-22' },
  { estudianteId: 38, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-24', fechaIngreso: '2026-06-24' },
  { estudianteId: 39, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-26', fechaIngreso: '2026-06-26' },
  { estudianteId: 40, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-06-29', fechaIngreso: '2026-06-29' },
  { estudianteId: 41, clubId: 3, tipoEstado: 'miembro', rolInternoId: 5, esDirectiva: false, esClubPrincipal: false, mensajePresentacion: null, fechaSolicitud: '2026-07-01', fechaIngreso: '2026-07-01' }
];

const actividades = [
  { id: 1, titulo: 'Taller de introducción a Arduino', descripcion: 'Sesión práctica de tres horas: armado del circuito, entradas analógicas y programación del microcontrolador. Se presta el kit de trabajo; trae tu laptop con el IDE instalado. No se requiere experiencia previa en electrónica.', cupoMaximo: 25, fecha: '2026-09-18', horaInicio: '18:00', horaFin: '21:00', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 1, lugarId: 1, tipoId: 6, estadoId: 2 },
  { id: 2, titulo: 'Salida fotográfica al centro histórico', descripcion: 'Recorrido por las plazas y balcones del centro histórico para practicar composición y luz natural. Basta con una cámara o tu celular.', cupoMaximo: 20, fecha: '2026-09-26', horaInicio: '09:00', horaFin: '13:00', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 5, lugarId: 3, tipoId: 5, estadoId: 2 },
  { id: 3, titulo: 'Ensayo general de fin de ciclo', descripcion: 'Último ensayo con vestuario completo antes de la presentación de fin de ciclo. Solo para integrantes de la Tuna.', cupoMaximo: 15, fecha: '2026-09-30', horaInicio: '19:00', horaFin: '21:00', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 2, lugarId: 4, tipoId: 3, estadoId: 2 },
  { id: 4, titulo: 'Torneo interno de voleibol', descripcion: 'Encuentro deportivo amistoso abierto a los integrantes y entusiastas del vóley universitario. Modalidad mixta por equipos.', cupoMaximo: 30, fecha: '2026-09-22', horaInicio: '16:00', horaFin: '19:00', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 3, lugarId: 2, tipoId: 2, estadoId: 2 },
  { id: 5, titulo: 'Visita técnica a planta', descripcion: 'Visita guiada a una planta de manufactura automatizada para conocer brazos robóticos y líneas de ensamblaje.', cupoMaximo: 20, fecha: '2026-08-28', horaInicio: '09:00', horaFin: '13:00', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 1, lugarId: 5, tipoId: 7, estadoId: 3 },
  { id: 6, titulo: 'Charla de fotografía nocturna', descripcion: 'Exposición, trípode y larga exposición: cómo fotografiar el campus de noche.', cupoMaximo: 40, fecha: '2026-08-14', horaInicio: '19:00', horaFin: '20:30', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: null, fechaCancelacion: null, clubId: 5, lugarId: 6, tipoId: 1, estadoId: 3 },
  { id: 7, titulo: 'Muestra de teatro: escenas breves', descripcion: 'Presentación de las escenas trabajadas en el taller de improvisación del ciclo.', cupoMaximo: 60, fecha: '2026-08-02', horaInicio: '18:00', horaFin: '19:30', periodo: 'este-ciclo', abiertaANoMiembros: false, motivoCancelacion: 'el Auditorio B no estuvo disponible por mantenimiento.', fechaCancelacion: '2026-07-30', clubId: 4, lugarId: 7, tipoId: 4, estadoId: 4 }
];

const inscripciones = [
  { estudianteId: 8, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 6, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 9, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 10, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 11, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 12, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 18, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 19, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 20, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-06', asistio: null },
  { estudianteId: 21, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-06', asistio: null },
  { estudianteId: 22, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-07', asistio: null },
  { estudianteId: 4, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-07', asistio: null },
  { estudianteId: 23, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-08', asistio: null },
  { estudianteId: 24, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-08', asistio: null },
  { estudianteId: 25, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-09', asistio: null },
  { estudianteId: 16, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-09', asistio: null },
  { estudianteId: 13, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-10', asistio: null },
  { estudianteId: 15, actividadId: 1, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-10', asistio: null },
  { estudianteId: 19, actividadId: 2, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-10', asistio: null },
  { estudianteId: 21, actividadId: 2, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-11', asistio: null },
  { estudianteId: 16, actividadId: 2, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-12', asistio: null },
  { estudianteId: 24, actividadId: 2, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-12', asistio: null },
  { estudianteId: 4, actividadId: 3, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-15', asistio: null },
  { estudianteId: 8, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 6, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 9, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 10, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 11, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-02', asistio: null },
  { estudianteId: 12, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 18, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 19, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 20, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 21, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 22, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 23, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 24, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-03', asistio: null },
  { estudianteId: 25, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 26, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 27, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 28, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 29, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 30, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 31, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 32, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 33, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-04', asistio: null },
  { estudianteId: 34, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 35, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 36, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 37, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 38, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 39, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 40, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 41, actividadId: 4, estadoCupo: 'confirmado', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 13, actividadId: 4, estadoCupo: 'espera', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 14, actividadId: 4, estadoCupo: 'espera', fechaInscripcion: '2026-09-05', asistio: null },
  { estudianteId: 15, actividadId: 4, estadoCupo: 'espera', fechaInscripcion: '2026-09-06', asistio: null },
  { estudianteId: 16, actividadId: 4, estadoCupo: 'espera', fechaInscripcion: '2026-09-06', asistio: null },
  { estudianteId: 17, actividadId: 4, estadoCupo: 'espera', fechaInscripcion: '2026-09-06', asistio: null },
  { estudianteId: 1, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-18', asistio: null },
  { estudianteId: 8, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-18', asistio: null },
  { estudianteId: 6, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-19', asistio: null },
  { estudianteId: 9, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-19', asistio: null },
  { estudianteId: 10, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-19', asistio: null },
  { estudianteId: 11, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-20', asistio: null },
  { estudianteId: 12, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-20', asistio: null },
  { estudianteId: 18, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-20', asistio: null },
  { estudianteId: 19, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-21', asistio: null },
  { estudianteId: 20, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-21', asistio: null },
  { estudianteId: 21, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-21', asistio: null },
  { estudianteId: 22, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-22', asistio: null },
  { estudianteId: 4, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-22', asistio: null },
  { estudianteId: 23, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-22', asistio: null },
  { estudianteId: 24, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-23', asistio: null },
  { estudianteId: 25, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-23', asistio: null },
  { estudianteId: 16, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-24', asistio: null },
  { estudianteId: 13, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-24', asistio: null },
  { estudianteId: 15, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-25', asistio: null },
  { estudianteId: 17, actividadId: 5, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-25', asistio: null },
  { estudianteId: 1, actividadId: 6, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-05', asistio: null },
  { estudianteId: 19, actividadId: 6, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-05', asistio: null },
  { estudianteId: 21, actividadId: 6, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-06', asistio: null },
  { estudianteId: 16, actividadId: 6, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-06', asistio: null },
  { estudianteId: 24, actividadId: 6, estadoCupo: 'confirmado', fechaInscripcion: '2026-08-07', asistio: null },
  { estudianteId: 14, actividadId: 7, estadoCupo: 'confirmado', fechaInscripcion: '2026-07-22', asistio: null },
  { estudianteId: 25, actividadId: 7, estadoCupo: 'confirmado', fechaInscripcion: '2026-07-23', asistio: null }
];

const anuncios = [
  { id: 1, titulo: 'Cambio de local para el ensayo del jueves', descripcion: 'El laboratorio H-210 estará en mantenimiento el jueves 11/09, así que nos reunimos en la Sala de ensayo N-002 a la misma hora, 18:00. Traigan sus kits armados y la práctica de sensores resuelta. Quien no pueda asistir, avísenme por este mismo tablón antes del miércoles.', fijarAnuncio: true, visibilidad: 'miembros', fechaPublicacion: '2026-09-03', horaPublicacion: '14:20', clubId: 1, prioridadId: 1, autorId: 2 },
  { id: 2, titulo: 'Convocatoria al equipo de competencia', descripcion: 'Buscamos cuatro integrantes para la liga nacional de sumo robots. Inscripciones hasta el 10/09.\n\nComenten aquí si les interesa y en qué área quieren apoyar: mecánica, electrónica o programación.', fijarAnuncio: true, visibilidad: 'miembros', fechaPublicacion: '2026-08-30', horaPublicacion: '10:15', clubId: 1, prioridadId: 2, autorId: 2 },
  { id: 3, titulo: 'Reunión de cargos para el Taller de Arduino', descripcion: 'Nos reunimos el martes 09/09 a las 13:00 en el Laboratorio H-210 para repartir tareas del Taller de introducción a Arduino del 18/09: materiales, registro de asistencia y apoyo en las mesas.', fijarAnuncio: false, visibilidad: 'cargos', fechaPublicacion: '2026-09-01', horaPublicacion: '12:00', clubId: 1, prioridadId: 2, autorId: 2 },
  { id: 4, titulo: 'Resultados de la visita técnica a planta', descripcion: 'Gracias a los 17 asistentes. Subimos las fotos y el informe a la galería del club.\n\nLa planta nos invitó a volver el próximo ciclo para ver la línea de ensamblaje automatizada.', fijarAnuncio: false, visibilidad: 'miembros', fechaPublicacion: '2026-08-29', horaPublicacion: '19:30', clubId: 1, prioridadId: 3, autorId: 2 },
  { id: 5, titulo: 'Nuevo horario de préstamo de kits', descripcion: 'De lunes a viernes de 10:00 a 17:00 en el H-210, con registro en el cuaderno de cargo.', fijarAnuncio: false, visibilidad: 'miembros', fechaPublicacion: '2026-08-18', horaPublicacion: '09:30', clubId: 1, prioridadId: 3, autorId: 2 },
  { id: 6, titulo: 'Repertorio para el ensayo general de fin de ciclo', descripcion: 'El ensayo general es el 30/09 a las 19:00 en la Sala de ensayo N-002. Vamos con «Clavelitos», «Fonseca» y «Pasacalle». Traigan la capa y el instrumento afinado.', fijarAnuncio: true, visibilidad: 'miembros', fechaPublicacion: '2026-09-15', horaPublicacion: '20:10', clubId: 2, prioridadId: 2, autorId: 5 },
  { id: 7, titulo: 'Equipos del torneo interno', descripcion: 'Ya están armados los equipos del Torneo interno de voleibol del 22/09 en el Coliseo. Lleguen 15:30 para el calentamiento; el primer partido empieza a las 16:00.', fijarAnuncio: true, visibilidad: 'miembros', fechaPublicacion: '2026-09-16', horaPublicacion: '18:00', clubId: 3, prioridadId: 1, autorId: 7 },
  { id: 8, titulo: 'Uniformes del club', descripcion: 'Quien todavía no recogió su polo del club puede pasar por el Coliseo después del entrenamiento del viernes.', fijarAnuncio: false, visibilidad: 'miembros', fechaPublicacion: '2026-09-05', horaPublicacion: '17:45', clubId: 3, prioridadId: 3, autorId: 7 },
  { id: 9, titulo: 'El grupo entra en receso', descripcion: 'Tras la cancelación de la Muestra de teatro: escenas breves, el grupo queda en receso este ciclo. Retomamos los talleres de improvisación el próximo semestre; les avisaremos por aquí.', fijarAnuncio: false, visibilidad: 'miembros', fechaPublicacion: '2026-08-05', horaPublicacion: '11:00', clubId: 4, prioridadId: 3, autorId: 2 }
];

const comentarios = [
  { id: 1, contenido: 'Perfecto, llevo el proyector y las extensiones a la sala N-002.', fechaPublicacion: '2026-09-03T15:10', anuncioId: 1, usuarioId: 22 },
  { id: 2, contenido: 'Yo llego 18:20, tengo clase hasta las 18:00. Dejen dos kits libres, por favor.', fechaPublicacion: '2026-09-03T16:05', anuncioId: 1, usuarioId: 1 },
  { id: 3, contenido: '¿La práctica de sensores es la del PDF que subieron la semana pasada?', fechaPublicacion: '2026-09-03T16:40', anuncioId: 1, usuarioId: 12 },
  { id: 4, contenido: 'Me apunto para programación, ya trabajé con los sensores de línea.', fechaPublicacion: '2026-08-30T11:02', anuncioId: 2, usuarioId: 10 },
  { id: 5, contenido: 'Yo puedo apoyar con la parte mecánica y el chasis.', fechaPublicacion: '2026-08-30T12:30', anuncioId: 2, usuarioId: 11 },
  { id: 6, contenido: '¿Las prácticas serían los sábados?', fechaPublicacion: '2026-08-31T09:15', anuncioId: 2, usuarioId: 18 },
  { id: 7, contenido: 'Me interesa electrónica. ¿Hay que llevar algún material?', fechaPublicacion: '2026-09-01T18:40', anuncioId: 2, usuarioId: 8 },
  { id: 8, contenido: 'Confirmado. Llevo la lista de materiales del taller.', fechaPublicacion: '2026-09-01T13:05', anuncioId: 3, usuarioId: 1 },
  { id: 9, contenido: 'Muy buena visita, gracias por organizarla.', fechaPublicacion: '2026-08-29T20:10', anuncioId: 4, usuarioId: 23 },
  { id: 10, contenido: 'Ojalá podamos volver para ver la línea automatizada.', fechaPublicacion: '2026-08-30T08:45', anuncioId: 4, usuarioId: 21 },
  { id: 11, contenido: 'Listo, llevo la bandurria afinada.', fechaPublicacion: '2026-09-15T21:00', anuncioId: 6, usuarioId: 4 },
  { id: 12, contenido: '¿Dónde podemos ver en qué equipo quedamos?', fechaPublicacion: '2026-09-16T18:30', anuncioId: 7, usuarioId: 6 },
  { id: 13, contenido: 'Ahí estaré a las 15:30.', fechaPublicacion: '2026-09-16T19:12', anuncioId: 7, usuarioId: 29 },
  { id: 14, contenido: 'Qué pena, pero aquí estaremos el próximo semestre.', fechaPublicacion: '2026-08-05T13:20', anuncioId: 9, usuarioId: 14 }
];

async function migrate() {
  try {
    await sequelize.sync({ force: true })
    await Carrera.bulkCreate(carreras);
    await Interes.bulkCreate(intereses);
    await Categoria.bulkCreate(categorias);
    await Pabellon.bulkCreate(pabellones);
    await Lugar.bulkCreate(lugares);
    await Tipo.bulkCreate(tipos);
    await Estado.bulkCreate(estados);
    await Prioridad.bulkCreate(prioridades);
    await RolInterno.bulkCreate(rolesInternos);
    await Usuario.bulkCreate(usuarios);
    await Estudiante.bulkCreate(estudiantes);
    await EstudianteInteres.bulkCreate(estudianteIntereses);
    await Club.bulkCreate(clubes);
    await Membresia.bulkCreate(membresias);
    await Actividad.bulkCreate(actividades);
    await InscripcionActividad.bulkCreate(inscripciones);
    await Anuncio.bulkCreate(anuncios);
    await ComentarioAnuncio.bulkCreate(comentarios);

    for (const tabla of ['Carrera', 'Interes', 'Categoria', 'Pabellon', 'Lugar', 'Tipo', 'Estado', 'Prioridad', 'RolInterno', 'Usuario', 'Club', 'Actividad', 'Anuncio', 'ComentarioAnuncio']) {
      await sequelize.query(
      `SELECT setval(pg_get_serial_sequence('"${tabla}"', 'id'), (SELECT MAX(id) FROM "${tabla}"))`
      )
    }

    console.log('Migracion terminada!')

  } catch (error) {
    console.log(error)
  } finally {
    await sequelize.close()
  }
}

migrate();
