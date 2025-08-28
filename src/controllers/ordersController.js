const createError = require('http-errors');
const { Order, OrderItem, Product } = require('../models');

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });
    if (!order) throw createError(404, 'Order not found');
    res.json(order);
  } catch (err) {
    next(err);
  }
};


const createOrder = async (req, res, next) => {
  try {
    const { customerId, items } = req.body;
    if (!customerId) throw createError(400, 'Customer ID is required');

    const order = await Order.create({ customerId });

    if (items && items.length) {
      const orderItems = items.map(i => ({ ...i, orderId: order.id }));
      await OrderItem.bulkCreate(orderItems);
    }

    const fullOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    res.status(201).json(fullOrder);
  } catch (err) {
    next(err);
  }
};


const updateOrder = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) throw createError(404, 'Order not found');

    await order.update(req.body);

    const fullOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    res.json(fullOrder);
  } catch (err) {
    next(err);
  }
};


const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) throw createError(404, 'Order not found');

    await order.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};
