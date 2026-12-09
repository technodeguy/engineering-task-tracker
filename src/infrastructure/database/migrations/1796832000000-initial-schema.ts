import type { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1796832000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        display_name varchar(120) NOT NULL CHECK (btrim(display_name) <> ''),
        email varchar(254) NOT NULL CHECK (email <> '' AND email = btrim(email)),
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE UNIQUE INDEX users_email_lower_uidx ON users (lower(email));

      CREATE TABLE projects (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name varchar(160) NOT NULL CHECK (btrim(name) <> ''),
        description text,
        created_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE TABLE project_members (
        project_id uuid NOT NULL REFERENCES projects (id) ON DELETE CASCADE,
        user_id uuid NOT NULL REFERENCES users (id),
        PRIMARY KEY (project_id, user_id)
      );
      CREATE INDEX project_members_user_idx ON project_members (user_id, project_id);

      CREATE TABLE tasks (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        project_id uuid NOT NULL REFERENCES projects (id) ON DELETE CASCADE,
        title varchar(200) NOT NULL CHECK (btrim(title) <> ''),
        description text,
        status varchar(20) NOT NULL DEFAULT 'todo',
        assignee_id uuid,
        deadline_at timestamptz NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT tasks_status_check CHECK (status IN ('todo', 'in_progress', 'done')),
        CONSTRAINT tasks_assignee_membership_fk FOREIGN KEY (project_id, assignee_id)
          REFERENCES project_members (project_id, user_id)
      );
      CREATE INDEX tasks_project_deadline_idx ON tasks (project_id, deadline_at, id);
      CREATE INDEX tasks_project_status_idx ON tasks (project_id, status);
      CREATE INDEX tasks_project_assignee_idx ON tasks (project_id, assignee_id);

      CREATE TABLE task_attachments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        task_id uuid NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
        uploaded_by uuid NOT NULL REFERENCES users (id),
        file_name varchar(255) NOT NULL CHECK (btrim(file_name) <> ''),
        content_type varchar(127) NOT NULL CHECK (btrim(content_type) <> ''),
        size_bytes bigint NOT NULL CHECK (size_bytes >= 0),
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX task_attachments_task_created_idx
        ON task_attachments (task_id, created_at, id);

      CREATE TABLE task_comments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        task_id uuid NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
        author_id uuid NOT NULL REFERENCES users (id),
        body varchar(4000) NOT NULL CHECK (btrim(body) <> ''),
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX task_comments_task_created_idx ON task_comments (task_id, created_at, id);
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE task_comments, task_attachments, tasks, project_members, projects, users;
    `);
  }
}
