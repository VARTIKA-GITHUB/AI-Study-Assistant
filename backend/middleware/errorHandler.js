export function errorHandler(err, req, res, next) {
  console.error('[Server Error]', err.message);

  const status = err.status || 500;
  const message = status === 500 ? 'Something went wrong on the server.' : err.message;

  res.status(status).json({ error: 'SERVER_ERROR', message });
}