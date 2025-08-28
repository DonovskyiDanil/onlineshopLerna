const express = require('express');
const createError = require('http-errors');
const app = express();

const brandRoutes = require('./src/routes/brand.routes');
const customerRoutes = require('./src/routes/customers.routes');
const categoriesRoutes = require('./src/routes/categories.routes');
const typesRoutes = require('./src/routes/types.routes');
const warehousesRoutes = require('./src/routes/warehouses.routes');
const orderitemsRoutes = require('./src/routes/orderitems.routes');
const productsRoutes = require('./src/routes/products.routes');
const ordersRoutes = require('./src/routes/orders.routes');

app.use(express.json());
app.use('/api/brands', brandRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/types', typesRoutes);
app.use('/api/warehouses', warehousesRoutes)
app.use('/api/orderitems', orderitemsRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

app.use((req, res, next) => {
  next(createError(404, 'Route not found'));
});


app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: { message: err.message } });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
