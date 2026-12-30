import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`announcement_enabled\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`announcement_label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`announcement_message\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`announcement_link_label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`announcement_link_url\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_announcement_enabled\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` ADD \`version_announcement_label\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` ADD \`version_announcement_message\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` ADD \`version_announcement_link_label\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` ADD \`version_announcement_link_url\` text;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`announcement_enabled\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`announcement_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`announcement_message\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`announcement_link_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`announcement_link_url\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_announcement_enabled\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` DROP COLUMN \`version_announcement_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` DROP COLUMN \`version_announcement_message\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` DROP COLUMN \`version_announcement_link_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_locales\` DROP COLUMN \`version_announcement_link_url\`;`)
}
