require('dotenv').config();

const dbConfig = {
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || null,
  database: process.env.DB_NAME || 'database_dev',
  host: process.env.DB_HOST || '127.0.0.1',
  dialect: process.env.DB_DIALECT || 'mysql',
};

module.exports = {
  // 1. Format yang dibutuhkan oleh Sequelize CLI untuk migrasi
  development: dbConfig,
  test: dbConfig,
  production: {
    ...dbConfig,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
  },

  // 2. Format tambahan untuk aplikasi Express Anda (jika diperlukan)
  app: {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET
  }
};