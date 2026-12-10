import type { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameProjectMembers1796900000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE project_members RENAME TO membership;
      ALTER TABLE membership RENAME CONSTRAINT project_members_pkey TO membership_pkey;
      ALTER TABLE membership RENAME CONSTRAINT project_members_project_id_fkey TO membership_project_id_fkey;
      ALTER TABLE membership RENAME CONSTRAINT project_members_user_id_fkey TO membership_user_id_fkey;
      ALTER INDEX project_members_user_idx RENAME TO membership_user_idx;
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER INDEX membership_user_idx RENAME TO project_members_user_idx;
      ALTER TABLE membership RENAME CONSTRAINT membership_user_id_fkey TO project_members_user_id_fkey;
      ALTER TABLE membership RENAME CONSTRAINT membership_project_id_fkey TO project_members_project_id_fkey;
      ALTER TABLE membership RENAME CONSTRAINT membership_pkey TO project_members_pkey;
      ALTER TABLE membership RENAME TO project_members;
    `);
  }
}
