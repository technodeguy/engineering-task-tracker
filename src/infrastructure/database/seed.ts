import { dataSource } from './data-source';

async function seed(): Promise<void> {
  await dataSource.initialize();

  try {
    await dataSource.transaction(async (manager) => {
      await manager.query(`
        INSERT INTO users (id, display_name, email) VALUES
          ('00000000-0000-4000-8000-000000000001', 'Maya Chen', 'maya@example.test'),
          ('00000000-0000-4000-8000-000000000002', 'Sam Rivera', 'sam@example.test')
        ON CONFLICT (id) DO NOTHING;

        INSERT INTO projects (id, name, description) VALUES
          ('00000000-0000-4000-8000-000000000010', 'Pump Station Retrofit',
           'Upgrade the pump station and prepare drawings for review.')
        ON CONFLICT (id) DO NOTHING;

        INSERT INTO project_members (project_id, user_id) VALUES
          ('00000000-0000-4000-8000-000000000010', '00000000-0000-4000-8000-000000000001'),
          ('00000000-0000-4000-8000-000000000010', '00000000-0000-4000-8000-000000000002')
        ON CONFLICT (project_id, user_id) DO NOTHING;

        INSERT INTO tasks (id, project_id, title, status, assignee_id, deadline_at) VALUES
          ('00000000-0000-4000-8000-000000000020', '00000000-0000-4000-8000-000000000010',
           'Review the piping layout', 'in_progress', '00000000-0000-4000-8000-000000000001',
           '2030-01-15T16:00:00Z'),
          ('00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000010',
           'Schedule the site inspection', 'todo', NULL, '2030-01-22T16:00:00Z')
        ON CONFLICT (id) DO NOTHING;

        INSERT INTO task_attachments (id, task_id, uploaded_by, file_name, content_type, size_bytes)
        VALUES ('00000000-0000-4000-8000-000000000030', '00000000-0000-4000-8000-000000000020',
                '00000000-0000-4000-8000-000000000001', 'piping-layout.pdf', 'application/pdf', 231684)
        ON CONFLICT (id) DO NOTHING;

        INSERT INTO task_comments (id, task_id, author_id, body)
        VALUES ('00000000-0000-4000-8000-000000000040', '00000000-0000-4000-8000-000000000020',
                '00000000-0000-4000-8000-000000000002', 'Please check clearance around the bypass valve.')
        ON CONFLICT (id) DO NOTHING;
      `);
    });
    console.log('Demo data is ready.');
  } finally {
    await dataSource.destroy();
  }
}

void seed().catch((error: unknown) => {
  console.error('Seeding failed:', error);
  process.exitCode = 1;
});
