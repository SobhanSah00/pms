import Database from 'better-sqlite3';
import { config } from '../config/envConfig.js';
import { logger } from '../config/loggers.js';
import {ApiError} from "../utils/ApiErrors.utils.js"

export class SqlDatabase {
  private static instance: SqlDatabase;
  private db: Database.Database | null = null;

  private constructor() {}

  static getInstance(): SqlDatabase {
    if (!SqlDatabase.instance) {
      SqlDatabase.instance = new SqlDatabase();
    }
    return SqlDatabase.instance;
  }

  connect(): void {
    try {
      this.db = new Database(config.database.path, {
        verbose: config.nodeEnv === 'development' ? console.log : undefined,
      });
      
      this.db.pragma('foreign_keys = ON');
      
      logger.info(`Connected to SQLite database at ${config.database.path}`);
    } catch (err:any) {
      logger.error('Error connecting to database:', err);
      throw new ApiError(500, 'Failed to connect to database', err);
    }
  }

  getDb(): Database.Database {
    if (!this.db) {
      throw new ApiError(500,'Database not connected');
    }
    return this.db;
  }

  prepare(sql: string): Database.Statement {
    return this.getDb().prepare(sql);
  }

  exec(sql: string): void {
    try {
      this.getDb().exec(sql);
    } catch (err: any) {
      logger.error('Exec error:', err);
      throw new ApiError(err.message);
    }
  }

  close(): void {
    if (this.db) {
      this.db.close();
      logger.info('Database connection closed');
      this.db = null;
    }
  }
}

export const sqlDatabase = SqlDatabase.getInstance();