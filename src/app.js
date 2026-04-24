const express = require('express');
const noteRoutes = require('./routes/note.routes');

const app = express();

app.use(express.json());

// Note routes
app.use('/api/notes', noteRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
    data: null
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Server or database error",
    data: null
  });
});

module.exports = app;
