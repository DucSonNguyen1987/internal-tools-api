const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const app = express();


app.use(express.json());
app.use(helmet());
app.use(cors());

const toolsRoutes = require('./routes/tools');
app.use('/api/tools', toolsRoutes);

const usageMetricsRoutes = require('./routes/usageMetrics');
app.use('/api/metrics', usageMetricsRoutes);

const categoriesRoutes = require('./routes/categories');
app.use('/api/categories', categoriesRoutes);

const usersRouter = require('./routes/users');
app.use('/api/users', usersRouter);

module.exports = app;