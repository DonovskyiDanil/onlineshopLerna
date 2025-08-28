const createError = require('http-errors');
const { Type } = require('../models');

const getTypes = async (req, res, next) => {
  try {
    const types = await Type.findAll();
    res.json(types);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getTypeById = async (req, res, next) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) throw createError(404, 'Type not found');
    res.json(type);
  } catch (err) {
    next(err);
  }
};

const createType = async (req, res, next) => {
  try {
    const { name, brandId } = req.body;
    const type = await Type.create({ name, brandId });
    res.status(201).json(type);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const updateType = async (req, res, next) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) throw createError(404, 'Type not found');
    await type.update(req.body);
    res.json(type);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteType = async (req, res, next) => {
  try {
    const type = await Type.findByPk(req.params.id);
    if (!type) throw createError(404, 'Type not found');
    await type.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTypes,
  getTypeById,
  createType,
  updateType,
  deleteType
};
