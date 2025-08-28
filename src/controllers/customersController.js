const createError = require('http-errors');
const { Customer } = require('../models');

const getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) throw createError(404, 'Customer not found');
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

const createCustomer = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) throw createError(400, 'Name, email и password обязательны');
    const customer = await Customer.create({ name, email, password });
    res.status(201).json(customer);
  } catch (err) {
    next(err);
  }
};

const updateCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) throw createError(404, 'Customer not found');
    const { name, email, password } = req.body;
    await customer.update({
      name: name || customer.name,
      email: email || customer.email,
      password: password || customer.password
    });
    res.json(customer);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) throw createError(404, 'Customer not found');
    await customer.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
};
