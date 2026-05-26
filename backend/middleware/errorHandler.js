export const errorHandler = (err, req, res, next) => {
  console.error('Global Error Handler:', err);

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    return res.status(400).json({ error: message });
  }

  // Mongoose CastError (e.g. invalid object ID format)
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid database identifier: ${err.value}` });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate resource value detected' });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'An unexpected server error occurred';

  res.status(statusCode).json({
    error: message
  });
};
