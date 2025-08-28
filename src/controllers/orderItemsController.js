const createError = require('http-errors');
const { OrderItem, Product, Order } = require('../models');

const getOrderItems = async (req, res, next) => {
  try {
    const items = await OrderItem.findAll({
      include: [
        { model: Product, as: 'product' },
        { model: Order, as: 'order' }
      ]
    });
    res.json(items);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getOrderItemById = async (req, res, next) => {
  try {
    const item = await OrderItem.findByPk(req.params.id, {
      include: [
        { model: Product, as: 'product' },
        { model: Order, as: 'order' }
      ]
    });
    if (!item) throw createError(404, 'OrderItem not found');
    res.json(item);
  } catch (err) {
    next(err);
  }
};

const createOrderItem = async (req, res, next) => {
  try {
    const item = await OrderItem.create(req.body);
    const fullItem = await OrderItem.findByPk(item.id, {
      include: [
        { model: Product, as: 'product' },
        { model: Order, as: 'order' }
      ]
    });
    res.status(201).json(fullItem);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const updateOrderItem = async (req, res, next) => {
  try {
    const item = await OrderItem.findByPk(req.params.id);
    if (!item) throw createError(404, 'OrderItem not found');
    await item.update(req.body);
    const fullItem = await OrderItem.findByPk(item.id, {
      include: [
        { model: Product, as: 'product' },
        { model: Order, as: 'order' }
      ]
    });
    res.json(fullItem);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteOrderItem = async (req, res, next) => {
  try {
    const item = await OrderItem.findByPk(req.params.id);
    if (!item) throw createError(404, 'OrderItem not found');
    await item.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getOrderItems,
  getOrderItemById,
  createOrderItem,
  updateOrderItem,
  deleteOrderItem
};
