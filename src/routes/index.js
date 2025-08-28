const express = require('express');
const customerRoutes = require('./customers.routes');
const productRoutes = require('./products.routes');
const brandRoutes = require('./brand.routes');
const categoriesRoutes = require('./categories.routes');
const ordersRoutes = require('./orders.routes');
const warehousesRoutes = require('./warehouses.routes');
const typesRoutes = require('./types.routes');
const orderitemsRoutes = require('./orderitems.routes');

const router = express.Router();

router.use('/сustomers', customerRoutes);
router.use('/products', productRoutes);
router.use('/brands', brandRoutes);
router.use('/categories', categoriesRoutes);
router.use('/orders', ordersRoutes);
router.use('/warehouses', warehousesRoutes);
router.use('/types', typesRoutes); 
router.use('orderitems', orderitemsRoutes);   


module.exports = router;
