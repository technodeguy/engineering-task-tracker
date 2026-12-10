import type { DataSourceOptions } from 'typeorm';
import { InitialSchema1796832000000 } from './migrations/1796832000000-initial-schema';
import { RenameProjectMembers1796900000000 } from './migrations/1796900000000-rename-project-members';
import { entitySchemas } from './repositories/entity-schemas';

export function getDatabaseOptions(): DataSourceOptions {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('Set DATABASE_URL in the environment or copy .env.example to .env.');
  }

  return {
    type: 'postgres',
    url: databaseUrl,
    connectTimeoutMS: 5000,
    installExtensions: false,
    synchronize: false,
    entities: entitySchemas,
    migrations: [InitialSchema1796832000000, RenameProjectMembers1796900000000],
  };
}
