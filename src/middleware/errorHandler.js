const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Di sini nanti bisa dipasang Logger (Winston/Pino) untuk mencatat error ke file log
  console.error(`[Error] ${req.method} ${req.url} - ${message}`);

  res.status(statusCode).json({
    success: false,
    status: statusCode,
    message: message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : {} // sembunyikan stack trace di produksi
  });
};

module.exports = errorHandler;