
const express = require('express');
const app = express();
const brandRoutes = require('./routes/brand.routes');  
const customerRoutes = require('./routes/customers.routes');
const categoriesRoutes = require('./routes/categories.routes');
const typesRoutes = require('./routes/types.routes');
const warehousesRoutes = require('./routes/warehouses.routes')
const orderitemsRoutes = require('./routes/orderitems.routes');
const productsRoutes = require('./routes/products.routes');
const ordersRoutes = require('./routes/orders.routes');

app.use(express.json()); 


app.use('/brands', brandRoutes);  
app.use('/customers', customerRoutes);
app.use('/categories', categoriesRoutes);
app.use('/types', typesRoutes);
app.use('/warehouses', warehousesRoutes);
app.use('/orderitems', orderitemsRoutes);
app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);
app.use('/orderitems', orderitemsRoutes);



app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
