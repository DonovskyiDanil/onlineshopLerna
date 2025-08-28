const createError = require('http-errors');
const { Brand } = require('../models');

const getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.findAll();
    res.json(brands);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getBrandById = async (req, res, next) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) throw createError(404, 'Brand not found');
    res.json(brand);
  } catch (err) {
    next(err);
  }
};

const createBrand = async (req, res, next) => {
  try {
    const { name } = req.body;
    const brand = await Brand.create({ name });
    res.status(201).json(brand);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const updateBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) throw createError(404, 'Brand not found');
    const { name } = req.body;
    await brand.update({ name: name || brand.name });
    res.json(brand);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) throw createError(404, 'Brand not found');
    await brand.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand
};
