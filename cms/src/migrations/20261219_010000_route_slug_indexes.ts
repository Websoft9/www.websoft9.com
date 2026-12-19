import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(
    sql`CREATE INDEX \`products_locales_route_slug_idx\` ON \`products_locales\` (\`route_slug\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`resources_locales_route_slug_idx\` ON \`resources_locales\` (\`route_slug\`);`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP INDEX \`products_locales_route_slug_idx\`;`)
  await db.run(sql`DROP INDEX \`resources_locales_route_slug_idx\`;`)
}
