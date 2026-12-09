import type { DataSourceOptions } from 'typeorm';
import { InitialSchema1796832000000 } from './migrations/1796832000000-initial-schema';

export function getDatabaseOptions(): DataSourceOptions {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('Set DATABASE_URL in the environment or copy .env.example to .env.');
  }

  return {
    type: 'postgres',
    url: databaseUrl,
    connectTimeoutMS: 5000,
    synchronize: false,
    migrations: [InitialSchema1796832000000],
  };
}
