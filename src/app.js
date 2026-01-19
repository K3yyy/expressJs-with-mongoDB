const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', require('./routes/user.routes'));

// Swagger
const setupSwagger = require('./swagger');
setupSwagger(app);

// Root route
app.get('/', (req, res) => res.json({ message: 'API is running ' }));

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Error handler
app.use(require('./middleware/error.middleware'));

module.exports = app;
