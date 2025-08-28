const createError = require('http-errors');
const { Product, Type, Warehouse } = require('../models');

const getProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: Type, as: 'type' },
        { model: Warehouse, as: 'warehouse' }  
      ]
    });
    res.json(products);
  } catch (err) {
    next(createError(500, err.message));
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        { model: Type, as: 'type' },
        { model: Warehouse, as: 'warehouse' } 
      ]
    });
    if (!product) throw createError(404, 'Product not found');
    res.json(product);
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { name, price, typeId, warehouseId } = req.body;
    const product = await Product.create({ name, price, typeId, warehouseId });
    const fullProduct = await Product.findByPk(product.id, {
      include: [
        { model: Type, as: 'type' },
        { model: Warehouse, as: 'warehouse' }  
      ]
    });
    res.status(201).json(fullProduct);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) throw createError(404, 'Product not found');
    await product.update(req.body);
    const fullProduct = await Product.findByPk(product.id, {
      include: [
        { model: Type, as: 'type' },
        { model: Warehouse, as: 'warehouse' }  
      ]
    });
    res.json(fullProduct);
  } catch (err) {
    next(createError(400, err.message));
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) throw createError(404, 'Product not found');
    await product.destroy();
    res.status(204).send();
  } catch (err) {
    next(createError(500, err.message));
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
