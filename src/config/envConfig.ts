import dotenv from 'dotenv';

dotenv.config({
    path: "../../.env"
});

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV ,
  database: {
    path: process.env.DATABASE_PATH || './database.sqlite',
  },
  cookie: {
    secret: process.env.COOKIE_SECRET || 'projectManagementSystem',
    maxAge: parseInt(process.env.COOKIE_MAX_AGE || '86400000', 10),
  },
};