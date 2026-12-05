// src/config/database.js
import Sequelize from 'sequelize';
import pg from 'pg';

try {
  process.loadEnvFile?.();
} catch {
  // En entornos productivos (Vercel / Azure) las variables provienen del sistema
}

const useSSL = process.env.DB_SSL === 'true' || Boolean(process.env.DATABASE_URL);

const commonOptions = {
  dialect: process.env.DB_DIALECT || 'postgres',
  dialectModule: pg,
  define: { freezeTableName: true },
  ...(useSSL && {
    dialectOptions: {
      ssl: { require: true, rejectUnauthorized: false }
    }
  })
};

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, commonOptions)
  : new Sequelize(
    process.env.DB_NAME || 'proyG3',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || '',
    {
      ...commonOptions,
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432
    }
  );

export default sequelize;