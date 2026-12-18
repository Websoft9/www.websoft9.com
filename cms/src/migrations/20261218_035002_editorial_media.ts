import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`content_reviews\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`subject\` text NOT NULL,
  	\`kind\` text NOT NULL,
  	\`language\` text NOT NULL,
  	\`field_name\` text NOT NULL,
  	\`evidence\` text,
  	\`proposal\` text,
  	\`status\` text DEFAULT 'open' NOT NULL,
  	\`decision\` text,
  	\`reviewer_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`reviewer_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`content_reviews_subject_idx\` ON \`content_reviews\` (\`subject\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_reviewer_idx\` ON \`content_reviews\` (\`reviewer_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_updated_at_idx\` ON \`content_reviews\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_created_at_idx\` ON \`content_reviews\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`content_reviews_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`products_id\` integer,
  	\`services_id\` integer,
  	\`resources_id\` integer,
  	\`catalogs_id\` integer,
  	\`resource_types_id\` integer,
  	\`tags_id\` integer,
  	\`price_models_id\` integer,
  	\`licenses_id\` integer,
  	\`programming_languages_id\` integer,
  	\`industries_id\` integer,
  	\`audiences_id\` integer,
  	\`organization_types_id\` integer,
  	\`media_types_id\` integer,
  	\`support_options_id\` integer,
  	\`organizations_id\` integer,
  	\`people_id\` integer,
  	\`assets_id\` integer,
  	\`features_id\` integer,
  	\`sections_id\` integer,
  	\`pages_id\` integer,
  	\`menus_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`content_reviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`catalogs_id\`) REFERENCES \`catalogs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resource_types_id\`) REFERENCES \`resource_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`price_models_id\`) REFERENCES \`price_models\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`licenses_id\`) REFERENCES \`licenses\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`programming_languages_id\`) REFERENCES \`programming_languages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`industries_id\`) REFERENCES \`industries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`audiences_id\`) REFERENCES \`audiences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organization_types_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_types_id\`) REFERENCES \`media_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`support_options_id\`) REFERENCES \`support_options\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`people_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`assets_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menus_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_order_idx\` ON \`content_reviews_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_parent_idx\` ON \`content_reviews_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_path_idx\` ON \`content_reviews_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_products_id_idx\` ON \`content_reviews_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_services_id_idx\` ON \`content_reviews_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_resources_id_idx\` ON \`content_reviews_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_catalogs_id_idx\` ON \`content_reviews_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_resource_types_id_idx\` ON \`content_reviews_rels\` (\`resource_types_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_tags_id_idx\` ON \`content_reviews_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_price_models_id_idx\` ON \`content_reviews_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_licenses_id_idx\` ON \`content_reviews_rels\` (\`licenses_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_programming_languages_id_idx\` ON \`content_reviews_rels\` (\`programming_languages_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_industries_id_idx\` ON \`content_reviews_rels\` (\`industries_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_audiences_id_idx\` ON \`content_reviews_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_organization_types_id_idx\` ON \`content_reviews_rels\` (\`organization_types_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_media_types_id_idx\` ON \`content_reviews_rels\` (\`media_types_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_support_options_id_idx\` ON \`content_reviews_rels\` (\`support_options_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_organizations_id_idx\` ON \`content_reviews_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_people_id_idx\` ON \`content_reviews_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_assets_id_idx\` ON \`content_reviews_rels\` (\`assets_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_features_id_idx\` ON \`content_reviews_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_sections_id_idx\` ON \`content_reviews_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_pages_id_idx\` ON \`content_reviews_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_menus_id_idx\` ON \`content_reviews_rels\` (\`menus_id\`);`)
  await db.run(sql`CREATE INDEX \`content_reviews_rels_users_id_idx\` ON \`content_reviews_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_content_reviews_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_subject\` text NOT NULL,
  	\`version_kind\` text NOT NULL,
  	\`version_language\` text NOT NULL,
  	\`version_field_name\` text NOT NULL,
  	\`version_evidence\` text,
  	\`version_proposal\` text,
  	\`version_status\` text DEFAULT 'open' NOT NULL,
  	\`version_decision\` text,
  	\`version_reviewer_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`content_reviews\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_reviewer_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_parent_idx\` ON \`_content_reviews_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_version_version_subject_idx\` ON \`_content_reviews_v\` (\`version_subject\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_version_version_reviewer_idx\` ON \`_content_reviews_v\` (\`version_reviewer_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_version_version_updated_at_idx\` ON \`_content_reviews_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_version_version_created_at_idx\` ON \`_content_reviews_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_created_at_idx\` ON \`_content_reviews_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_updated_at_idx\` ON \`_content_reviews_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_content_reviews_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`products_id\` integer,
  	\`services_id\` integer,
  	\`resources_id\` integer,
  	\`catalogs_id\` integer,
  	\`resource_types_id\` integer,
  	\`tags_id\` integer,
  	\`price_models_id\` integer,
  	\`licenses_id\` integer,
  	\`programming_languages_id\` integer,
  	\`industries_id\` integer,
  	\`audiences_id\` integer,
  	\`organization_types_id\` integer,
  	\`media_types_id\` integer,
  	\`support_options_id\` integer,
  	\`organizations_id\` integer,
  	\`people_id\` integer,
  	\`assets_id\` integer,
  	\`features_id\` integer,
  	\`sections_id\` integer,
  	\`pages_id\` integer,
  	\`menus_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_content_reviews_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`catalogs_id\`) REFERENCES \`catalogs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resource_types_id\`) REFERENCES \`resource_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`price_models_id\`) REFERENCES \`price_models\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`licenses_id\`) REFERENCES \`licenses\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`programming_languages_id\`) REFERENCES \`programming_languages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`industries_id\`) REFERENCES \`industries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`audiences_id\`) REFERENCES \`audiences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organization_types_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_types_id\`) REFERENCES \`media_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`support_options_id\`) REFERENCES \`support_options\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`people_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`assets_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menus_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_order_idx\` ON \`_content_reviews_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_parent_idx\` ON \`_content_reviews_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_path_idx\` ON \`_content_reviews_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_products_id_idx\` ON \`_content_reviews_v_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_services_id_idx\` ON \`_content_reviews_v_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_resources_id_idx\` ON \`_content_reviews_v_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_catalogs_id_idx\` ON \`_content_reviews_v_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_resource_types_id_idx\` ON \`_content_reviews_v_rels\` (\`resource_types_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_tags_id_idx\` ON \`_content_reviews_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_price_models_id_idx\` ON \`_content_reviews_v_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_licenses_id_idx\` ON \`_content_reviews_v_rels\` (\`licenses_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_programming_languages_id_idx\` ON \`_content_reviews_v_rels\` (\`programming_languages_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_industries_id_idx\` ON \`_content_reviews_v_rels\` (\`industries_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_audiences_id_idx\` ON \`_content_reviews_v_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_organization_types_id_idx\` ON \`_content_reviews_v_rels\` (\`organization_types_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_media_types_id_idx\` ON \`_content_reviews_v_rels\` (\`media_types_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_support_options_id_idx\` ON \`_content_reviews_v_rels\` (\`support_options_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_organizations_id_idx\` ON \`_content_reviews_v_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_people_id_idx\` ON \`_content_reviews_v_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_assets_id_idx\` ON \`_content_reviews_v_rels\` (\`assets_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_features_id_idx\` ON \`_content_reviews_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_sections_id_idx\` ON \`_content_reviews_v_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_pages_id_idx\` ON \`_content_reviews_v_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_menus_id_idx\` ON \`_content_reviews_v_rels\` (\`menus_id\`);`)
  await db.run(sql`CREATE INDEX \`_content_reviews_v_rels_users_id_idx\` ON \`_content_reviews_v_rels\` (\`users_id\`);`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`source_url\` text;`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_source_url_idx\` ON \`media\` (\`source_url\`);`)
  await db.run(sql`ALTER TABLE \`_media_v\` ADD \`version_source_url\` text;`)
  await db.run(sql`CREATE INDEX \`_media_v_version_version_source_url_idx\` ON \`_media_v\` (\`version_source_url\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`content_reviews_id\` integer REFERENCES content_reviews(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_content_reviews_id_idx\` ON \`payload_locked_documents_rels\` (\`content_reviews_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DELETE FROM payload_locked_documents_rels WHERE content_reviews_id IS NOT NULL;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_content_reviews_id_idx;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN content_reviews_id;`)
  await db.run(sql`DROP TABLE _content_reviews_v_rels;`)
  await db.run(sql`DROP TABLE _content_reviews_v;`)
  await db.run(sql`DROP TABLE content_reviews_rels;`)
  await db.run(sql`DROP TABLE content_reviews;`)
  await db.run(sql`DROP INDEX \`media_source_url_idx\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`source_url\`;`)
  await db.run(sql`DROP INDEX \`_media_v_version_version_source_url_idx\`;`)
  await db.run(sql`ALTER TABLE \`_media_v\` DROP COLUMN \`version_source_url\`;`)
}
