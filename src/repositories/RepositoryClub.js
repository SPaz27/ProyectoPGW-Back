// src/repositories/RepositoryClub.js
// H2
import sequelize from '../config/database.js';
import { Club, Categoria, Galeria } from '../models/relaciones.js';
import RepositoryBase from './RepositoryBase.js';

const repository = new RepositoryBase(Club);

const includeCompleto = [
    {
        model: Categoria,
        as: 'categoria',
        attributes: ['id', 'nombre']
    },
    {
        model: Galeria,
        attributes: ['id', 'imgGaleria']
    }
];

const atributosConConteo = {
    include: [
        [sequelize.literal(`(SELECT COUNT(*)::int FROM "Membresia" AS m WHERE m."clubId" = "Club"."id" AND m."tipoEstado" = 'miembro')`), 'miembros']
    ]
};

// se modifica porque pertenece a Categoria y tiene Galeria
repository.findAll = async () => {
    try {
        return await Club.findAll({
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
        return await Club.findOne({
            where: { id: id },
            attributes: atributosConConteo,
            include: includeCompleto
        });
    } catch (error) {
        console.log(error);
        return null;
    }
};

// busqueda por slug para abrir el perfil del club
repository.findBySlug = async (slug) => {
    try {
        return await Club.findOne({
            where: { slug: slug },
            attributes: atributosConConteo,
            include: includeCompleto
        });
    } catch (error) {
        console.log(error);
        return null;
    }
};

export default repository;
