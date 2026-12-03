// .\src\controllers\categoria.controller.js
import categoriaRepository from '../repositories/categoria.repository.js';

async function findAll(req, res) {
  const result = await categoriaRepository.findAll();
  if (result === null) return res.status(500).json({ message: 'Error al obtener categorías' });
  return res.json(result);
}

async function findOne(req, res) {
  const result = await categoriaRepository.findOne(req.params.id);
  if (result === null) return res.status(404).json({ message: 'Categoría no encontrada' });
  return res.json(result);
}

async function create(req, res) {
  const result = await categoriaRepository.create(req.body);
  if (result === null) return res.status(400).json({ message: 'No se pudo crear la categoría' });
  return res.status(201).json(result);
}

async function update(req, res) {
  const result = await categoriaRepository.update(req.body, req.params.id);
  if (result === null) return res.status(400).json({ message: 'No se pudo actualizar la categoría' });
  return res.json(result);
}

async function remove(req, res) {
  const result = await categoriaRepository.remove(req.params.id);
  if (result === null) return res.status(400).json({ message: 'No se pudo eliminar la categoría' });
  return res.json(result);
}

export default { findAll, findOne, create, update, remove };