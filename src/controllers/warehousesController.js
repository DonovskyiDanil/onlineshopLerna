const createError = require('http-errors');
const { Warehouse } = require('../models');

const getWarehouses = async (req, res, next) => {
  try {
    const warehouses = await Warehouse.findAll();
    res.json(warehouses);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getWarehouseById = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) throw createError(404, 'Warehouse not found');
    res.json(warehouse);
  } catch (err) {
    next(err);
  }
};

const createWarehouse = async (req, res, next) => {
  try {
    const { name, location } = req.body;
    const warehouse = await Warehouse.create({ name, location });
    res.status(201).json(warehouse);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const updateWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) throw createError(404, 'Warehouse not found');
    await warehouse.update(req.body);
    res.json(warehouse);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) throw createError(404, 'Warehouse not found');
    await warehouse.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse
};
