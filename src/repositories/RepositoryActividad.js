// src/repositories/RepositoryActividad.js
// H4
import sequelize from '../config/database.js';
import { Actividad, Club, Lugar, Pabellon, Tipo, Estado } from '../models/relaciones.js';
import RepositoryBase from './RepositoryBase.js';

const repository = new RepositoryBase(Actividad);

const includeCompleto = [
    {
        model: Club,
        attributes: ['id', 'nombre', 'slug']
    },
    {
        model: Lugar,
        attributes: ['id', 'nombre', 'pabellonId'],
        include: [
            {
                model: Pabellon,
                attributes: ['id', 'nombre']
            }
        ]
    },
    {
        model: Tipo,
        attributes: ['id', 'nombre']
    },
    {
        model: Estado,
        attributes: ['id', 'nombre']
    }
];

const contarInscripciones = (estadoCupo) => sequelize.literal(
    `(SELECT COUNT(*)::int FROM "InscripcionActividad" AS i WHERE i."actividadId" = "Actividad"."id" AND i."estadoCupo" = '${estadoCupo}')`
);

const atributosConConteo = {
    include: [
        [contarInscripciones('confirmado'), 'inscritos'],
        [contarInscripciones('espera'), 'listaEspera']
    ]
};

// se modifica porque pertenece a Club, Lugar, Tipo y Estado
repository.findAll = async () => {
    try {
        return await Actividad.findAll({
            attributes: atributosConConteo,
            include: includeCompleto
        });
    } catch (error) {
        console.log(error);
        return null;
    }
};

repository.findOne = async (id) => {
    try {
        return await Actividad.findOne({
            where: { id: id },
            attributes: atributosConConteo,
            include: includeCompleto
        });
    } catch (error) {
        console.log(error);
        return null;
    }
};

export default repository;
