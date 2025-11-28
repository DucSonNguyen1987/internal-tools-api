const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const errorHandler = require('./middlewares/error');

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/openapi.json');

const app = express();


app.use(express.json());
app.use(helmet());
app.use(cors());

// Routes
const toolsRoutes = require('./routes/tools');
const usageMetricsRoutes = require('./routes/usageMetrics');
const categoriesRoutes = require('./routes/categories');
const usersRouter = require('./routes/users');


app.use('/api/tools', toolsRoutes);
app.use('/api/usage-metrics', usageMetricsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/users', usersRouter);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware erreur
app.use(errorHandler);



module.exports = app;