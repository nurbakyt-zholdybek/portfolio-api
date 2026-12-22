// Entry point: sets up Express, middleware, routes, 404 and error handling.
const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

// Built-in middleware: parse JSON bodies
app.use(express.json());

// Custom middleware: log every request
app.use(logger);

// Routes
app.use('/api/profiles', profileRoutes);

// 404: unknown route (runs only if no route above answered)
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.originalUrl} does not exist`
  });
});

// Centralized error handler (must have 4 parameters)
app.use((err, req, res, next) => {
  // Broken JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Request body contains invalid JSON'
    });
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Something went wrong on the server'
    });
  }

  res.status(status).json({ error: err.message, message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
