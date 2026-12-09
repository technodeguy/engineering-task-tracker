import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { getDatabaseOptions } from './database-options';

export const dataSource = new DataSource(getDatabaseOptions());
