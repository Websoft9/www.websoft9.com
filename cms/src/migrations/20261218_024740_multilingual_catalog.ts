import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`products_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`question\` text NOT NULL,
  	\`answer\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_faq_order_idx\` ON \`products_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_faq_parent_id_idx\` ON \`products_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`products_faq_parent_uuid_idx\` ON \`products_faq\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`products_faq_locale_idx\` ON \`products_faq\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`products_distribution\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`edition\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_distribution_order_idx\` ON \`products_distribution\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_distribution_parent_id_idx\` ON \`products_distribution\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`products_distribution_parent_uuid_idx\` ON \`products_distribution\` (\`_parent_id\`,\`_uuid\`);`)
  await db.run(sql`CREATE TABLE \`products_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_texts_order_parent\` ON \`products_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`products_texts_locale_parent\` ON \`products_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_products_v_version_faq\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`question\` text NOT NULL,
  	\`answer\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_products_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_products_v_version_faq_order_idx\` ON \`_products_v_version_faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_version_faq_parent_id_idx\` ON \`_products_v_version_faq\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_version_faq_locale_idx\` ON \`_products_v_version_faq\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_products_v_version_distribution\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`edition\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_products_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_products_v_version_distribution_order_idx\` ON \`_products_v_version_distribution\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_version_distribution_parent_id_idx\` ON \`_products_v_version_distribution\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_products_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_products_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_products_v_texts_order_parent\` ON \`_products_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_texts_locale_parent\` ON \`_products_v_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`services_tasks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_tasks_order_idx\` ON \`services_tasks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`services_tasks_parent_id_idx\` ON \`services_tasks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`services_tasks_parent_uuid_idx\` ON \`services_tasks\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`services_tasks_locale_idx\` ON \`services_tasks\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`services_values\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_values_order_idx\` ON \`services_values\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`services_values_parent_id_idx\` ON \`services_values\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`services_values_parent_uuid_idx\` ON \`services_values\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`services_values_locale_idx\` ON \`services_values\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`services_offers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`market\` text NOT NULL,
  	\`currency\` text NOT NULL,
  	\`amount\` numeric NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_offers_order_idx\` ON \`services_offers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`services_offers_parent_id_idx\` ON \`services_offers\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`services_offers_parent_uuid_idx\` ON \`services_offers\` (\`_parent_id\`,\`_uuid\`);`)
  await db.run(sql`CREATE TABLE \`services_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_texts_order_parent\` ON \`services_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`services_texts_locale_parent\` ON \`services_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_services_v_version_tasks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_services_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_services_v_version_tasks_order_idx\` ON \`_services_v_version_tasks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_version_tasks_parent_id_idx\` ON \`_services_v_version_tasks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_version_tasks_locale_idx\` ON \`_services_v_version_tasks\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_services_v_version_values\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_services_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_services_v_version_values_order_idx\` ON \`_services_v_version_values\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_version_values_parent_id_idx\` ON \`_services_v_version_values\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_version_values_locale_idx\` ON \`_services_v_version_values\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_services_v_version_offers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`market\` text NOT NULL,
  	\`currency\` text NOT NULL,
  	\`amount\` numeric NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_services_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_services_v_version_offers_order_idx\` ON \`_services_v_version_offers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_version_offers_parent_id_idx\` ON \`_services_v_version_offers\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_services_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_services_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_services_v_texts_order_parent\` ON \`_services_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_texts_locale_parent\` ON \`_services_v_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`resources_feature_list\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`resources_feature_list_order_idx\` ON \`resources_feature_list\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`resources_feature_list_parent_id_idx\` ON \`resources_feature_list\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`resources_feature_list_parent_uuid_idx\` ON \`resources_feature_list\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`resources_feature_list_locale_idx\` ON \`resources_feature_list\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`resources_actions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`resources_actions_order_idx\` ON \`resources_actions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`resources_actions_parent_id_idx\` ON \`resources_actions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`resources_actions_parent_uuid_idx\` ON \`resources_actions\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`resources_actions_locale_idx\` ON \`resources_actions\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`resources_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`resources_texts_order_parent\` ON \`resources_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_texts_locale_parent\` ON \`resources_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_resources_v_version_feature_list\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_resources_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_resources_v_version_feature_list_order_idx\` ON \`_resources_v_version_feature_list\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_feature_list_parent_id_idx\` ON \`_resources_v_version_feature_list\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_feature_list_locale_idx\` ON \`_resources_v_version_feature_list\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_resources_v_version_actions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_resources_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_resources_v_version_actions_order_idx\` ON \`_resources_v_version_actions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_actions_parent_id_idx\` ON \`_resources_v_version_actions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_actions_locale_idx\` ON \`_resources_v_version_actions\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_resources_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_resources_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_resources_v_texts_order_parent\` ON \`_resources_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_texts_locale_parent\` ON \`_resources_v_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`resource_types\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`icon_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`icon_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`resource_types_contentful_id_idx\` ON \`resource_types\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`resource_types_key_idx\` ON \`resource_types\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_icon_idx\` ON \`resource_types\` (\`icon_id\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_updated_at_idx\` ON \`resource_types\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_created_at_idx\` ON \`resource_types\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`resource_types_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`resource_types\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`resource_types_locales_parent_id_locale_unique\` ON \`resource_types_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`resource_types_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`resource_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`resource_types_rels_order_idx\` ON \`resource_types_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_rels_parent_idx\` ON \`resource_types_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_rels_path_idx\` ON \`resource_types_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`resource_types_rels_users_id_idx\` ON \`resource_types_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_resource_types_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_icon_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`resource_types\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_icon_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_resource_types_v_parent_idx\` ON \`_resource_types_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_version_version_contentful_id_idx\` ON \`_resource_types_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_version_version_key_idx\` ON \`_resource_types_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_version_version_icon_idx\` ON \`_resource_types_v\` (\`version_icon_id\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_version_version_updated_at_idx\` ON \`_resource_types_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_version_version_created_at_idx\` ON \`_resource_types_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_created_at_idx\` ON \`_resource_types_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_updated_at_idx\` ON \`_resource_types_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_resource_types_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_resource_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_resource_types_v_locales_parent_id_locale_unique\` ON \`_resource_types_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_resource_types_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_resource_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_resource_types_v_rels_order_idx\` ON \`_resource_types_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_rels_parent_idx\` ON \`_resource_types_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_rels_path_idx\` ON \`_resource_types_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_resource_types_v_rels_users_id_idx\` ON \`_resource_types_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`tags\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tags_contentful_id_idx\` ON \`tags\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`tags_key_idx\` ON \`tags\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`tags_updated_at_idx\` ON \`tags\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`tags_created_at_idx\` ON \`tags\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`tags_locales\` (
  	\`title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tags_locales_parent_id_locale_unique\` ON \`tags_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`tags_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tags_texts_order_parent\` ON \`tags_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tags_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tags_rels_order_idx\` ON \`tags_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_parent_idx\` ON \`tags_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_path_idx\` ON \`tags_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`tags_rels_users_id_idx\` ON \`tags_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_tags_v_parent_idx\` ON \`_tags_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_contentful_id_idx\` ON \`_tags_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_key_idx\` ON \`_tags_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_updated_at_idx\` ON \`_tags_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_version_version_created_at_idx\` ON \`_tags_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_created_at_idx\` ON \`_tags_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_updated_at_idx\` ON \`_tags_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tags_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tags_v_locales_parent_id_locale_unique\` ON \`_tags_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tags_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tags_v_texts_order_parent\` ON \`_tags_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tags_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tags_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_order_idx\` ON \`_tags_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_parent_idx\` ON \`_tags_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_path_idx\` ON \`_tags_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_tags_v_rels_users_id_idx\` ON \`_tags_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`price_models\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`price_models_contentful_id_idx\` ON \`price_models\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`price_models_key_idx\` ON \`price_models\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`price_models_updated_at_idx\` ON \`price_models\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`price_models_created_at_idx\` ON \`price_models\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`price_models_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`cycle\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`price_models\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`price_models_locales_parent_id_locale_unique\` ON \`price_models_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`price_models_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`price_models\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`price_models_rels_order_idx\` ON \`price_models_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`price_models_rels_parent_idx\` ON \`price_models_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`price_models_rels_path_idx\` ON \`price_models_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`price_models_rels_users_id_idx\` ON \`price_models_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_price_models_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`price_models\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_price_models_v_parent_idx\` ON \`_price_models_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_version_version_contentful_id_idx\` ON \`_price_models_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_version_version_key_idx\` ON \`_price_models_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_version_version_updated_at_idx\` ON \`_price_models_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_version_version_created_at_idx\` ON \`_price_models_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_created_at_idx\` ON \`_price_models_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_updated_at_idx\` ON \`_price_models_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_price_models_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`version_cycle\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_price_models_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_price_models_v_locales_parent_id_locale_unique\` ON \`_price_models_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_price_models_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_price_models_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_price_models_v_rels_order_idx\` ON \`_price_models_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_rels_parent_idx\` ON \`_price_models_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_rels_path_idx\` ON \`_price_models_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_price_models_v_rels_users_id_idx\` ON \`_price_models_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`licenses\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`name\` text,
  	\`url\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`licenses_contentful_id_idx\` ON \`licenses\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`licenses_key_idx\` ON \`licenses\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`licenses_updated_at_idx\` ON \`licenses\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`licenses_created_at_idx\` ON \`licenses\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`licenses_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`licenses\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`licenses_locales_parent_id_locale_unique\` ON \`licenses_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`licenses_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`licenses\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`licenses_rels_order_idx\` ON \`licenses_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`licenses_rels_parent_idx\` ON \`licenses_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`licenses_rels_path_idx\` ON \`licenses_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`licenses_rels_users_id_idx\` ON \`licenses_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_licenses_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_name\` text,
  	\`version_url\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`licenses\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_licenses_v_parent_idx\` ON \`_licenses_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_version_version_contentful_id_idx\` ON \`_licenses_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_version_version_key_idx\` ON \`_licenses_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_version_version_updated_at_idx\` ON \`_licenses_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_version_version_created_at_idx\` ON \`_licenses_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_created_at_idx\` ON \`_licenses_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_updated_at_idx\` ON \`_licenses_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_licenses_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_licenses_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_licenses_v_locales_parent_id_locale_unique\` ON \`_licenses_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_licenses_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_licenses_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_licenses_v_rels_order_idx\` ON \`_licenses_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_rels_parent_idx\` ON \`_licenses_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_rels_path_idx\` ON \`_licenses_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_licenses_v_rels_users_id_idx\` ON \`_licenses_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`programming_languages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`url\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`programming_languages_contentful_id_idx\` ON \`programming_languages\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`programming_languages_key_idx\` ON \`programming_languages\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`programming_languages_updated_at_idx\` ON \`programming_languages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`programming_languages_created_at_idx\` ON \`programming_languages\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`programming_languages_locales\` (
  	\`title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`programming_languages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`programming_languages_locales_parent_id_locale_unique\` ON \`programming_languages_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`programming_languages_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`programming_languages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`programming_languages_rels_order_idx\` ON \`programming_languages_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`programming_languages_rels_parent_idx\` ON \`programming_languages_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`programming_languages_rels_path_idx\` ON \`programming_languages_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`programming_languages_rels_users_id_idx\` ON \`programming_languages_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_programming_languages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_url\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`programming_languages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_parent_idx\` ON \`_programming_languages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_version_version_contentful_id_idx\` ON \`_programming_languages_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_version_version_key_idx\` ON \`_programming_languages_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_version_version_updated_at_idx\` ON \`_programming_languages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_version_version_created_at_idx\` ON \`_programming_languages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_created_at_idx\` ON \`_programming_languages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_updated_at_idx\` ON \`_programming_languages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_programming_languages_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_programming_languages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_programming_languages_v_locales_parent_id_locale_unique\` ON \`_programming_languages_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_programming_languages_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_programming_languages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_rels_order_idx\` ON \`_programming_languages_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_rels_parent_idx\` ON \`_programming_languages_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_rels_path_idx\` ON \`_programming_languages_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_programming_languages_v_rels_users_id_idx\` ON \`_programming_languages_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`industries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`industries_contentful_id_idx\` ON \`industries\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`industries_key_idx\` ON \`industries\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`industries_updated_at_idx\` ON \`industries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`industries_created_at_idx\` ON \`industries\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`industries_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`industries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`industries_locales_parent_id_locale_unique\` ON \`industries_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`industries_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`industries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`industries_rels_order_idx\` ON \`industries_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`industries_rels_parent_idx\` ON \`industries_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`industries_rels_path_idx\` ON \`industries_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`industries_rels_users_id_idx\` ON \`industries_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_industries_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`industries\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_industries_v_parent_idx\` ON \`_industries_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_version_version_contentful_id_idx\` ON \`_industries_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_version_version_key_idx\` ON \`_industries_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_version_version_updated_at_idx\` ON \`_industries_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_version_version_created_at_idx\` ON \`_industries_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_created_at_idx\` ON \`_industries_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_updated_at_idx\` ON \`_industries_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_industries_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_industries_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_industries_v_locales_parent_id_locale_unique\` ON \`_industries_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_industries_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_industries_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_industries_v_rels_order_idx\` ON \`_industries_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_rels_parent_idx\` ON \`_industries_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_rels_path_idx\` ON \`_industries_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_industries_v_rels_users_id_idx\` ON \`_industries_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`audiences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`audiences_contentful_id_idx\` ON \`audiences\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`audiences_key_idx\` ON \`audiences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`audiences_updated_at_idx\` ON \`audiences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`audiences_created_at_idx\` ON \`audiences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`audiences_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`audiences\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`audiences_locales_parent_id_locale_unique\` ON \`audiences_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`audiences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`audiences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`audiences_rels_order_idx\` ON \`audiences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`audiences_rels_parent_idx\` ON \`audiences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`audiences_rels_path_idx\` ON \`audiences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`audiences_rels_users_id_idx\` ON \`audiences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_audiences_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`audiences\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_audiences_v_parent_idx\` ON \`_audiences_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_version_version_contentful_id_idx\` ON \`_audiences_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_version_version_key_idx\` ON \`_audiences_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_version_version_updated_at_idx\` ON \`_audiences_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_version_version_created_at_idx\` ON \`_audiences_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_created_at_idx\` ON \`_audiences_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_updated_at_idx\` ON \`_audiences_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_audiences_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_audiences_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_audiences_v_locales_parent_id_locale_unique\` ON \`_audiences_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_audiences_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_audiences_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_audiences_v_rels_order_idx\` ON \`_audiences_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_rels_parent_idx\` ON \`_audiences_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_rels_path_idx\` ON \`_audiences_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_audiences_v_rels_users_id_idx\` ON \`_audiences_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`organization_types\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`organization_types_contentful_id_idx\` ON \`organization_types\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`organization_types_key_idx\` ON \`organization_types\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`organization_types_updated_at_idx\` ON \`organization_types\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`organization_types_created_at_idx\` ON \`organization_types\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`organization_types_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`organization_types_locales_parent_id_locale_unique\` ON \`organization_types_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`organization_types_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`organization_types_rels_order_idx\` ON \`organization_types_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`organization_types_rels_parent_idx\` ON \`organization_types_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`organization_types_rels_path_idx\` ON \`organization_types_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`organization_types_rels_users_id_idx\` ON \`organization_types_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_organization_types_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_organization_types_v_parent_idx\` ON \`_organization_types_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_version_version_contentful_id_idx\` ON \`_organization_types_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_version_version_key_idx\` ON \`_organization_types_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_version_version_updated_at_idx\` ON \`_organization_types_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_version_version_created_at_idx\` ON \`_organization_types_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_created_at_idx\` ON \`_organization_types_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_updated_at_idx\` ON \`_organization_types_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_organization_types_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_organization_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_organization_types_v_locales_parent_id_locale_unique\` ON \`_organization_types_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_organization_types_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_organization_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_organization_types_v_rels_order_idx\` ON \`_organization_types_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_rels_parent_idx\` ON \`_organization_types_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_rels_path_idx\` ON \`_organization_types_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_organization_types_v_rels_users_id_idx\` ON \`_organization_types_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`media_types\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`media_types_contentful_id_idx\` ON \`media_types\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_types_key_idx\` ON \`media_types\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`media_types_updated_at_idx\` ON \`media_types\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_types_created_at_idx\` ON \`media_types\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`media_types_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`media_types\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`media_types_locales_parent_id_locale_unique\` ON \`media_types_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`media_types_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`media_types\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`media_types_rels_order_idx\` ON \`media_types_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`media_types_rels_parent_idx\` ON \`media_types_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_types_rels_path_idx\` ON \`media_types_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`media_types_rels_users_id_idx\` ON \`media_types_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_media_types_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`media_types\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_media_types_v_parent_idx\` ON \`_media_types_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_version_version_contentful_id_idx\` ON \`_media_types_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_version_version_key_idx\` ON \`_media_types_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_version_version_updated_at_idx\` ON \`_media_types_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_version_version_created_at_idx\` ON \`_media_types_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_created_at_idx\` ON \`_media_types_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_updated_at_idx\` ON \`_media_types_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_media_types_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_media_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_media_types_v_locales_parent_id_locale_unique\` ON \`_media_types_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_media_types_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_media_types_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_media_types_v_rels_order_idx\` ON \`_media_types_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_rels_parent_idx\` ON \`_media_types_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_rels_path_idx\` ON \`_media_types_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_media_types_v_rels_users_id_idx\` ON \`_media_types_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`support_options\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`support_options_contentful_id_idx\` ON \`support_options\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`support_options_key_idx\` ON \`support_options\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`support_options_updated_at_idx\` ON \`support_options\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`support_options_created_at_idx\` ON \`support_options\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`support_options_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`support_options\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`support_options_locales_parent_id_locale_unique\` ON \`support_options_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`support_options_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`support_options\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`support_options_rels_order_idx\` ON \`support_options_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`support_options_rels_parent_idx\` ON \`support_options_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`support_options_rels_path_idx\` ON \`support_options_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`support_options_rels_users_id_idx\` ON \`support_options_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_support_options_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`support_options\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_support_options_v_parent_idx\` ON \`_support_options_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_version_version_contentful_id_idx\` ON \`_support_options_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_version_version_key_idx\` ON \`_support_options_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_version_version_updated_at_idx\` ON \`_support_options_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_version_version_created_at_idx\` ON \`_support_options_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_created_at_idx\` ON \`_support_options_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_updated_at_idx\` ON \`_support_options_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_support_options_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_support_options_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_support_options_v_locales_parent_id_locale_unique\` ON \`_support_options_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_support_options_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_support_options_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_support_options_v_rels_order_idx\` ON \`_support_options_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_rels_parent_idx\` ON \`_support_options_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_rels_path_idx\` ON \`_support_options_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_support_options_v_rels_users_id_idx\` ON \`_support_options_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`organizations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`kind_id\` integer,
  	\`logo_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`kind_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`organizations_contentful_id_idx\` ON \`organizations\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`organizations_key_idx\` ON \`organizations\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`organizations_kind_idx\` ON \`organizations\` (\`kind_id\`);`)
  await db.run(sql`CREATE INDEX \`organizations_logo_idx\` ON \`organizations\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`organizations_updated_at_idx\` ON \`organizations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`organizations_created_at_idx\` ON \`organizations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`organizations_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`content\` text,
  	\`website_url\` text,
  	\`store_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`organizations_locales_parent_id_locale_unique\` ON \`organizations_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`organizations_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`organizations_rels_order_idx\` ON \`organizations_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`organizations_rels_parent_idx\` ON \`organizations_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`organizations_rels_path_idx\` ON \`organizations_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`organizations_rels_users_id_idx\` ON \`organizations_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_organizations_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_kind_id\` integer,
  	\`version_logo_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_kind_id\`) REFERENCES \`organization_types\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_logo_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_organizations_v_parent_idx\` ON \`_organizations_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_contentful_id_idx\` ON \`_organizations_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_key_idx\` ON \`_organizations_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_kind_idx\` ON \`_organizations_v\` (\`version_kind_id\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_logo_idx\` ON \`_organizations_v\` (\`version_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_updated_at_idx\` ON \`_organizations_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_version_version_created_at_idx\` ON \`_organizations_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_created_at_idx\` ON \`_organizations_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_updated_at_idx\` ON \`_organizations_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_organizations_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`version_content\` text,
  	\`version_website_url\` text,
  	\`version_store_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_organizations_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_organizations_v_locales_parent_id_locale_unique\` ON \`_organizations_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_organizations_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_organizations_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_organizations_v_rels_order_idx\` ON \`_organizations_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_rels_parent_idx\` ON \`_organizations_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_rels_path_idx\` ON \`_organizations_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_organizations_v_rels_users_id_idx\` ON \`_organizations_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`people\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`kind\` text,
  	\`picture_url\` text,
  	\`blog_url\` text,
  	\`organization_id\` integer,
  	\`email\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`organization_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`people_contentful_id_idx\` ON \`people\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`people_key_idx\` ON \`people\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`people_organization_idx\` ON \`people\` (\`organization_id\`);`)
  await db.run(sql`CREATE INDEX \`people_updated_at_idx\` ON \`people\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`people_created_at_idx\` ON \`people\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`people_locales\` (
  	\`title\` text NOT NULL,
  	\`role\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`people_locales_parent_id_locale_unique\` ON \`people_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`people_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`people_texts_order_parent\` ON \`people_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`people_texts_locale_parent\` ON \`people_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`people_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`people_rels_order_idx\` ON \`people_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`people_rels_parent_idx\` ON \`people_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`people_rels_path_idx\` ON \`people_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`people_rels_users_id_idx\` ON \`people_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_people_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_kind\` text,
  	\`version_picture_url\` text,
  	\`version_blog_url\` text,
  	\`version_organization_id\` integer,
  	\`version_email\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_organization_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_people_v_parent_idx\` ON \`_people_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_version_version_contentful_id_idx\` ON \`_people_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_version_version_key_idx\` ON \`_people_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_version_version_organization_idx\` ON \`_people_v\` (\`version_organization_id\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_version_version_updated_at_idx\` ON \`_people_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_version_version_created_at_idx\` ON \`_people_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_created_at_idx\` ON \`_people_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_updated_at_idx\` ON \`_people_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_people_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_role\` text,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_people_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_people_v_locales_parent_id_locale_unique\` ON \`_people_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_people_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	\`locale\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_people_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_people_v_texts_order_parent\` ON \`_people_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_texts_locale_parent\` ON \`_people_v_texts\` (\`locale\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_people_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_people_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_people_v_rels_order_idx\` ON \`_people_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_rels_parent_idx\` ON \`_people_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_rels_path_idx\` ON \`_people_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_people_v_rels_users_id_idx\` ON \`_people_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`assets\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`assets_contentful_id_idx\` ON \`assets\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`assets_key_idx\` ON \`assets\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`assets_updated_at_idx\` ON \`assets\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`assets_created_at_idx\` ON \`assets\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`assets_locales\` (
  	\`title\` text NOT NULL,
  	\`url\` text,
  	\`file_id\` integer,
  	\`alt\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`assets_file_idx\` ON \`assets_locales\` (\`file_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`assets_locales_parent_id_locale_unique\` ON \`assets_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`assets_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`assets_texts_order_parent\` ON \`assets_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`assets_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`assets_rels_order_idx\` ON \`assets_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`assets_rels_parent_idx\` ON \`assets_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`assets_rels_path_idx\` ON \`assets_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`assets_rels_users_id_idx\` ON \`assets_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_assets_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_assets_v_parent_idx\` ON \`_assets_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_version_version_contentful_id_idx\` ON \`_assets_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_version_version_key_idx\` ON \`_assets_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_version_version_updated_at_idx\` ON \`_assets_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_version_version_created_at_idx\` ON \`_assets_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_created_at_idx\` ON \`_assets_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_updated_at_idx\` ON \`_assets_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_assets_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_url\` text,
  	\`version_file_id\` integer,
  	\`version_alt\` text,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`version_file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_assets_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_assets_v_version_version_file_idx\` ON \`_assets_v_locales\` (\`version_file_id\`,\`_locale\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`_assets_v_locales_parent_id_locale_unique\` ON \`_assets_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_assets_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_assets_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_assets_v_texts_order_parent\` ON \`_assets_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_assets_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_assets_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_assets_v_rels_order_idx\` ON \`_assets_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_rels_parent_idx\` ON \`_assets_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_rels_path_idx\` ON \`_assets_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_assets_v_rels_users_id_idx\` ON \`_assets_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`features_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_links_order_idx\` ON \`features_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`features_links_parent_id_idx\` ON \`features_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`features_links_parent_uuid_idx\` ON \`features_links\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`features_links_locale_idx\` ON \`features_links\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`features\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`icon\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`features_contentful_id_idx\` ON \`features\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`features_key_idx\` ON \`features\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`features_updated_at_idx\` ON \`features\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`features_created_at_idx\` ON \`features\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`features_locales\` (
  	\`title\` text NOT NULL,
  	\`subtitle\` text,
  	\`description\` text,
  	\`image_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`features_locales_parent_id_locale_unique\` ON \`features_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`features_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_texts_order_parent\` ON \`features_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`features_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`features_rels_order_idx\` ON \`features_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_parent_idx\` ON \`features_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_path_idx\` ON \`features_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`features_rels_users_id_idx\` ON \`features_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_version_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_version_links_order_idx\` ON \`_features_v_version_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_links_parent_id_idx\` ON \`_features_v_version_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_links_locale_idx\` ON \`_features_v_version_links\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_features_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_icon\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_parent_idx\` ON \`_features_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_contentful_id_idx\` ON \`_features_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_key_idx\` ON \`_features_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_updated_at_idx\` ON \`_features_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_version_version_created_at_idx\` ON \`_features_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_created_at_idx\` ON \`_features_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_updated_at_idx\` ON \`_features_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_subtitle\` text,
  	\`version_description\` text,
  	\`version_image_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_features_v_locales_parent_id_locale_unique\` ON \`_features_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_texts_order_parent\` ON \`_features_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_features_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_features_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_features_v_rels_order_idx\` ON \`_features_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_parent_idx\` ON \`_features_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_path_idx\` ON \`_features_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_features_v_rels_users_id_idx\` ON \`_features_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`sections_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sections_buttons_order_idx\` ON \`sections_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`sections_buttons_parent_id_idx\` ON \`sections_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_buttons_parent_uuid_idx\` ON \`sections_buttons\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`sections_buttons_locale_idx\` ON \`sections_buttons\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`sections_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sections_links_order_idx\` ON \`sections_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`sections_links_parent_id_idx\` ON \`sections_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_links_parent_uuid_idx\` ON \`sections_links\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`sections_links_locale_idx\` ON \`sections_links\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`sections_inputs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sections_inputs_order_idx\` ON \`sections_inputs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`sections_inputs_parent_id_idx\` ON \`sections_inputs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_inputs_parent_uuid_idx\` ON \`sections_inputs\` (\`_parent_id\`,\`_locale\`,\`_uuid\`);`)
  await db.run(sql`CREATE INDEX \`sections_inputs_locale_idx\` ON \`sections_inputs\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`sections\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_contentful_id_idx\` ON \`sections\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_key_idx\` ON \`sections\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`sections_updated_at_idx\` ON \`sections\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`sections_created_at_idx\` ON \`sections\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`sections_locales\` (
  	\`title\` text NOT NULL,
  	\`subtitle\` text,
  	\`background_image\` text,
  	\`media_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`sections_locales_parent_id_locale_unique\` ON \`sections_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`sections_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sections_texts_order_parent\` ON \`sections_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`sections_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`features_id\` integer,
  	\`organizations_id\` integer,
  	\`people_id\` integer,
  	\`resources_id\` integer,
  	\`sections_id\` integer,
  	\`products_id\` integer,
  	\`services_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`people_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`sections_rels_order_idx\` ON \`sections_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_parent_idx\` ON \`sections_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_path_idx\` ON \`sections_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_features_id_idx\` ON \`sections_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_organizations_id_idx\` ON \`sections_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_people_id_idx\` ON \`sections_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_resources_id_idx\` ON \`sections_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_sections_id_idx\` ON \`sections_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_products_id_idx\` ON \`sections_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_services_id_idx\` ON \`sections_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_rels_users_id_idx\` ON \`sections_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_version_buttons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_version_buttons_order_idx\` ON \`_sections_v_version_buttons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_buttons_parent_id_idx\` ON \`_sections_v_version_buttons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_buttons_locale_idx\` ON \`_sections_v_version_buttons\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_version_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_version_links_order_idx\` ON \`_sections_v_version_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_links_parent_id_idx\` ON \`_sections_v_version_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_links_locale_idx\` ON \`_sections_v_version_links\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_version_inputs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_version_inputs_order_idx\` ON \`_sections_v_version_inputs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_inputs_parent_id_idx\` ON \`_sections_v_version_inputs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_inputs_locale_idx\` ON \`_sections_v_version_inputs\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_parent_idx\` ON \`_sections_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_contentful_id_idx\` ON \`_sections_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_key_idx\` ON \`_sections_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_updated_at_idx\` ON \`_sections_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_created_at_idx\` ON \`_sections_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_created_at_idx\` ON \`_sections_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_updated_at_idx\` ON \`_sections_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_subtitle\` text,
  	\`version_background_image\` text,
  	\`version_media_url\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_sections_v_locales_parent_id_locale_unique\` ON \`_sections_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_texts_order_parent\` ON \`_sections_v_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`features_id\` integer,
  	\`organizations_id\` integer,
  	\`people_id\` integer,
  	\`resources_id\` integer,
  	\`sections_id\` integer,
  	\`products_id\` integer,
  	\`services_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`people_id\`) REFERENCES \`people\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_order_idx\` ON \`_sections_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_parent_idx\` ON \`_sections_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_path_idx\` ON \`_sections_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_features_id_idx\` ON \`_sections_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_organizations_id_idx\` ON \`_sections_v_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_people_id_idx\` ON \`_sections_v_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_resources_id_idx\` ON \`_sections_v_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_sections_id_idx\` ON \`_sections_v_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_products_id_idx\` ON \`_sections_v_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_services_id_idx\` ON \`_sections_v_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_users_id_idx\` ON \`_sections_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_contentful_id_idx\` ON \`pages\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_key_idx\` ON \`pages\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`pages_updated_at_idx\` ON \`pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_created_at_idx\` ON \`pages\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`pages_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_locales_parent_id_locale_unique\` ON \`pages_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`pages_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`sections_id\` integer,
  	\`tags_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_rels_order_idx\` ON \`pages_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_parent_idx\` ON \`pages_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_path_idx\` ON \`pages_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_sections_id_idx\` ON \`pages_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_tags_id_idx\` ON \`pages_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_rels_users_id_idx\` ON \`pages_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_contentful_id_idx\` ON \`_pages_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_key_idx\` ON \`_pages_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_description\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_locales_parent_id_locale_unique\` ON \`_pages_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`sections_id\` integer,
  	\`tags_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tags_id\`) REFERENCES \`tags\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_order_idx\` ON \`_pages_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_parent_idx\` ON \`_pages_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_path_idx\` ON \`_pages_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_sections_id_idx\` ON \`_pages_v_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_tags_id_idx\` ON \`_pages_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_rels_users_id_idx\` ON \`_pages_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`menus\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contentful_id\` text,
  	\`key\` text NOT NULL,
  	\`placement\` text,
  	\`position\` numeric DEFAULT 0,
  	\`icon_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`icon_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`menus_contentful_id_idx\` ON \`menus\` (\`contentful_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`menus_key_idx\` ON \`menus\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`menus_icon_idx\` ON \`menus\` (\`icon_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_updated_at_idx\` ON \`menus\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`menus_created_at_idx\` ON \`menus\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`menus_locales\` (
  	\`title\` text NOT NULL,
  	\`url\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`menus_locales_parent_id_locale_unique\` ON \`menus_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`menus_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`menus_id\` integer,
  	\`catalogs_id\` integer,
  	\`features_id\` integer,
  	\`products_id\` integer,
  	\`resources_id\` integer,
  	\`services_id\` integer,
  	\`organizations_id\` integer,
  	\`pages_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menus_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`catalogs_id\`) REFERENCES \`catalogs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`menus_rels_order_idx\` ON \`menus_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_parent_idx\` ON \`menus_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_path_idx\` ON \`menus_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_menus_id_idx\` ON \`menus_rels\` (\`menus_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_catalogs_id_idx\` ON \`menus_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_features_id_idx\` ON \`menus_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_products_id_idx\` ON \`menus_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_resources_id_idx\` ON \`menus_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_services_id_idx\` ON \`menus_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_organizations_id_idx\` ON \`menus_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_pages_id_idx\` ON \`menus_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`menus_rels_users_id_idx\` ON \`menus_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_menus_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_contentful_id\` text,
  	\`version_key\` text NOT NULL,
  	\`version_placement\` text,
  	\`version_position\` numeric DEFAULT 0,
  	\`version_icon_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_icon_id\`) REFERENCES \`assets\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_menus_v_parent_idx\` ON \`_menus_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_version_version_contentful_id_idx\` ON \`_menus_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_version_version_key_idx\` ON \`_menus_v\` (\`version_key\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_version_version_icon_idx\` ON \`_menus_v\` (\`version_icon_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_version_version_updated_at_idx\` ON \`_menus_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_version_version_created_at_idx\` ON \`_menus_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_created_at_idx\` ON \`_menus_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_updated_at_idx\` ON \`_menus_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_menus_v_locales\` (
  	\`version_title\` text NOT NULL,
  	\`version_url\` text,
  	\`version_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_menus_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_menus_v_locales_parent_id_locale_unique\` ON \`_menus_v_locales\` (\`_parent_id\`,\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`_menus_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`menus_id\` integer,
  	\`catalogs_id\` integer,
  	\`features_id\` integer,
  	\`products_id\` integer,
  	\`resources_id\` integer,
  	\`services_id\` integer,
  	\`organizations_id\` integer,
  	\`pages_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_menus_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`menus_id\`) REFERENCES \`menus\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`catalogs_id\`) REFERENCES \`catalogs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`features_id\`) REFERENCES \`features\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`resources_id\`) REFERENCES \`resources\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`organizations_id\`) REFERENCES \`organizations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_order_idx\` ON \`_menus_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_parent_idx\` ON \`_menus_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_path_idx\` ON \`_menus_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_menus_id_idx\` ON \`_menus_v_rels\` (\`menus_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_catalogs_id_idx\` ON \`_menus_v_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_features_id_idx\` ON \`_menus_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_products_id_idx\` ON \`_menus_v_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_resources_id_idx\` ON \`_menus_v_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_services_id_idx\` ON \`_menus_v_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_organizations_id_idx\` ON \`_menus_v_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_pages_id_idx\` ON \`_menus_v_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`_menus_v_rels_users_id_idx\` ON \`_menus_v_rels\` (\`users_id\`);`)
  await db.run(sql`DROP INDEX \`catalogs_rels_products_id_idx\`;`)
  await db.run(sql`DROP INDEX \`catalogs_rels_users_id_idx\`;`)
  await db.run(sql`ALTER TABLE \`catalogs_rels\` ADD \`locale\` text;`)
  await db.run(sql`ALTER TABLE \`catalogs_rels\` ADD \`catalogs_id\` integer REFERENCES catalogs(id);`)
  await db.run(sql`ALTER TABLE \`catalogs_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_locale_idx\` ON \`catalogs_rels\` (\`locale\`);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_catalogs_id_idx\` ON \`catalogs_rels\` (\`catalogs_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_resources_id_idx\` ON \`catalogs_rels\` (\`resources_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_products_id_idx\` ON \`catalogs_rels\` (\`products_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_users_id_idx\` ON \`catalogs_rels\` (\`users_id\`,\`locale\`);`)
  await db.run(sql`DROP INDEX \`_catalogs_v_rels_products_id_idx\`;`)
  await db.run(sql`DROP INDEX \`_catalogs_v_rels_users_id_idx\`;`)
  await db.run(sql`ALTER TABLE \`_catalogs_v_rels\` ADD \`locale\` text;`)
  await db.run(sql`ALTER TABLE \`_catalogs_v_rels\` ADD \`catalogs_id\` integer REFERENCES catalogs(id);`)
  await db.run(sql`ALTER TABLE \`_catalogs_v_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_locale_idx\` ON \`_catalogs_v_rels\` (\`locale\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_catalogs_id_idx\` ON \`_catalogs_v_rels\` (\`catalogs_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_resources_id_idx\` ON \`_catalogs_v_rels\` (\`resources_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_products_id_idx\` ON \`_catalogs_v_rels\` (\`products_id\`,\`locale\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_users_id_idx\` ON \`_catalogs_v_rels\` (\`users_id\`,\`locale\`);`)
  await db.run(sql`ALTER TABLE \`catalogs\` ADD \`contentful_id\` text;`)
  await db.run(sql`CREATE UNIQUE INDEX \`catalogs_contentful_id_idx\` ON \`catalogs\` (\`contentful_id\`);`)
  await db.run(sql`ALTER TABLE \`_catalogs_v\` ADD \`version_contentful_id\` text;`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_version_version_contentful_id_idx\` ON \`_catalogs_v\` (\`version_contentful_id\`);`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`logo_asset_id\` integer REFERENCES assets(id);`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`license_id\` integer REFERENCES licenses(id);`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`license_additional\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`trademark_url\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`has_enterprise\` integer;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`production\` integer;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`app_store\` integer;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`vcpu\` numeric;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`memory\` numeric;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`storage\` numeric;`)
  await db.run(sql`CREATE UNIQUE INDEX \`products_contentful_id_idx\` ON \`products\` (\`contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`products_logo_asset_idx\` ON \`products\` (\`logo_asset_id\`);`)
  await db.run(sql`CREATE INDEX \`products_license_idx\` ON \`products\` (\`license_id\`);`)
  await db.run(sql`ALTER TABLE \`products_locales\` ADD \`route_slug\` text;`)
  await db.run(sql`ALTER TABLE \`products_locales\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`products_locales\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`products_locales\` ADD \`marketplace_content\` text;`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`price_models_id\` integer REFERENCES price_models(id);`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`industries_id\` integer REFERENCES industries(id);`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`audiences_id\` integer REFERENCES audiences(id);`)
  await db.run(sql`ALTER TABLE \`products_rels\` ADD \`programming_languages_id\` integer REFERENCES programming_languages(id);`)
  await db.run(sql`CREATE INDEX \`products_rels_tags_id_idx\` ON \`products_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_price_models_id_idx\` ON \`products_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_resources_id_idx\` ON \`products_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_industries_id_idx\` ON \`products_rels\` (\`industries_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_audiences_id_idx\` ON \`products_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_programming_languages_id_idx\` ON \`products_rels\` (\`programming_languages_id\`);`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_logo_asset_id\` integer REFERENCES assets(id);`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_license_id\` integer REFERENCES licenses(id);`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_license_additional\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_trademark_url\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_has_enterprise\` integer;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_production\` integer;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_app_store\` integer;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_vcpu\` numeric;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_memory\` numeric;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_storage\` numeric;`)
  await db.run(sql`CREATE INDEX \`_products_v_version_version_contentful_id_idx\` ON \`_products_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_version_version_logo_asset_idx\` ON \`_products_v\` (\`version_logo_asset_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_version_version_license_idx\` ON \`_products_v\` (\`version_license_id\`);`)
  await db.run(sql`ALTER TABLE \`_products_v_locales\` ADD \`version_route_slug\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v_locales\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v_locales\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v_locales\` ADD \`version_marketplace_content\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`price_models_id\` integer REFERENCES price_models(id);`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`industries_id\` integer REFERENCES industries(id);`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`audiences_id\` integer REFERENCES audiences(id);`)
  await db.run(sql`ALTER TABLE \`_products_v_rels\` ADD \`programming_languages_id\` integer REFERENCES programming_languages(id);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_tags_id_idx\` ON \`_products_v_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_price_models_id_idx\` ON \`_products_v_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_resources_id_idx\` ON \`_products_v_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_industries_id_idx\` ON \`_products_v_rels\` (\`industries_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_audiences_id_idx\` ON \`_products_v_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`_products_v_rels_programming_languages_id_idx\` ON \`_products_v_rels\` (\`programming_languages_id\`);`)
  await db.run(sql`ALTER TABLE \`services\` ADD \`contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`services\` ADD \`hot\` numeric;`)
  await db.run(sql`ALTER TABLE \`services\` ADD \`review\` numeric;`)
  await db.run(sql`CREATE UNIQUE INDEX \`services_contentful_id_idx\` ON \`services\` (\`contentful_id\`);`)
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`image_url\` text;`)
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`buy_remark\` text;`)
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`catalogs_id\` integer REFERENCES catalogs(id);`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`organization_types_id\` integer REFERENCES organization_types(id);`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`audiences_id\` integer REFERENCES audiences(id);`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`price_models_id\` integer REFERENCES price_models(id);`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`services_id\` integer REFERENCES services(id);`)
  await db.run(sql`ALTER TABLE \`services_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`CREATE INDEX \`services_rels_catalogs_id_idx\` ON \`services_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`services_rels_organization_types_id_idx\` ON \`services_rels\` (\`organization_types_id\`);`)
  await db.run(sql`CREATE INDEX \`services_rels_audiences_id_idx\` ON \`services_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`services_rels_price_models_id_idx\` ON \`services_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`services_rels_services_id_idx\` ON \`services_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`services_rels_tags_id_idx\` ON \`services_rels\` (\`tags_id\`);`)
  await db.run(sql`ALTER TABLE \`_services_v\` ADD \`version_contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`_services_v\` ADD \`version_hot\` numeric;`)
  await db.run(sql`ALTER TABLE \`_services_v\` ADD \`version_review\` numeric;`)
  await db.run(sql`CREATE INDEX \`_services_v_version_version_contentful_id_idx\` ON \`_services_v\` (\`version_contentful_id\`);`)
  await db.run(sql`ALTER TABLE \`_services_v_locales\` ADD \`version_image_url\` text;`)
  await db.run(sql`ALTER TABLE \`_services_v_locales\` ADD \`version_buy_remark\` text;`)
  await db.run(sql`ALTER TABLE \`_services_v_locales\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_services_v_locales\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`catalogs_id\` integer REFERENCES catalogs(id);`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`organization_types_id\` integer REFERENCES organization_types(id);`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`audiences_id\` integer REFERENCES audiences(id);`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`price_models_id\` integer REFERENCES price_models(id);`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`services_id\` integer REFERENCES services(id);`)
  await db.run(sql`ALTER TABLE \`_services_v_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_catalogs_id_idx\` ON \`_services_v_rels\` (\`catalogs_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_organization_types_id_idx\` ON \`_services_v_rels\` (\`organization_types_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_audiences_id_idx\` ON \`_services_v_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_price_models_id_idx\` ON \`_services_v_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_services_id_idx\` ON \`_services_v_rels\` (\`services_id\`);`)
  await db.run(sql`CREATE INDEX \`_services_v_rels_tags_id_idx\` ON \`_services_v_rels\` (\`tags_id\`);`)
  await db.run(sql`ALTER TABLE \`resources\` ADD \`contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`resources\` ADD \`resource_type_id\` integer REFERENCES resource_types(id);`)
  await db.run(sql`CREATE UNIQUE INDEX \`resources_contentful_id_idx\` ON \`resources\` (\`contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_resource_type_idx\` ON \`resources\` (\`resource_type_id\`);`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`route_slug\` text;`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`image_url\` text;`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`download_url\` text;`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`marketplace_content\` text;`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`resources_locales\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`resources_rels\` ADD \`people_id\` integer REFERENCES people(id);`)
  await db.run(sql`ALTER TABLE \`resources_rels\` ADD \`organizations_id\` integer REFERENCES organizations(id);`)
  await db.run(sql`ALTER TABLE \`resources_rels\` ADD \`features_id\` integer REFERENCES features(id);`)
  await db.run(sql`ALTER TABLE \`resources_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`ALTER TABLE \`resources_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`CREATE INDEX \`resources_rels_people_id_idx\` ON \`resources_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_rels_organizations_id_idx\` ON \`resources_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_rels_features_id_idx\` ON \`resources_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_rels_resources_id_idx\` ON \`resources_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`resources_rels_tags_id_idx\` ON \`resources_rels\` (\`tags_id\`);`)
  await db.run(sql`ALTER TABLE \`_resources_v\` ADD \`version_contentful_id\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v\` ADD \`version_resource_type_id\` integer REFERENCES resource_types(id);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_version_contentful_id_idx\` ON \`_resources_v\` (\`version_contentful_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_version_version_resource_type_idx\` ON \`_resources_v\` (\`version_resource_type_id\`);`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_route_slug\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_image_url\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_download_url\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_marketplace_content\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_locales\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_resources_v_rels\` ADD \`people_id\` integer REFERENCES people(id);`)
  await db.run(sql`ALTER TABLE \`_resources_v_rels\` ADD \`organizations_id\` integer REFERENCES organizations(id);`)
  await db.run(sql`ALTER TABLE \`_resources_v_rels\` ADD \`features_id\` integer REFERENCES features(id);`)
  await db.run(sql`ALTER TABLE \`_resources_v_rels\` ADD \`resources_id\` integer REFERENCES resources(id);`)
  await db.run(sql`ALTER TABLE \`_resources_v_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`CREATE INDEX \`_resources_v_rels_people_id_idx\` ON \`_resources_v_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_rels_organizations_id_idx\` ON \`_resources_v_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_rels_features_id_idx\` ON \`_resources_v_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_rels_resources_id_idx\` ON \`_resources_v_rels\` (\`resources_id\`);`)
  await db.run(sql`CREATE INDEX \`_resources_v_rels_tags_id_idx\` ON \`_resources_v_rels\` (\`tags_id\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`resource_types_id\` integer REFERENCES resource_types(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`tags_id\` integer REFERENCES tags(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`price_models_id\` integer REFERENCES price_models(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`licenses_id\` integer REFERENCES licenses(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`programming_languages_id\` integer REFERENCES programming_languages(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`industries_id\` integer REFERENCES industries(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`audiences_id\` integer REFERENCES audiences(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`organization_types_id\` integer REFERENCES organization_types(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`media_types_id\` integer REFERENCES media_types(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`support_options_id\` integer REFERENCES support_options(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`organizations_id\` integer REFERENCES organizations(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`people_id\` integer REFERENCES people(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`assets_id\` integer REFERENCES assets(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`features_id\` integer REFERENCES features(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`sections_id\` integer REFERENCES sections(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`pages_id\` integer REFERENCES pages(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`menus_id\` integer REFERENCES menus(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_resource_types_id_idx\` ON \`payload_locked_documents_rels\` (\`resource_types_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tags_id_idx\` ON \`payload_locked_documents_rels\` (\`tags_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_price_models_id_idx\` ON \`payload_locked_documents_rels\` (\`price_models_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_licenses_id_idx\` ON \`payload_locked_documents_rels\` (\`licenses_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_programming_languages_id_idx\` ON \`payload_locked_documents_rels\` (\`programming_languages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_industries_id_idx\` ON \`payload_locked_documents_rels\` (\`industries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_audiences_id_idx\` ON \`payload_locked_documents_rels\` (\`audiences_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_organization_types_id_idx\` ON \`payload_locked_documents_rels\` (\`organization_types_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_types_id_idx\` ON \`payload_locked_documents_rels\` (\`media_types_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_support_options_id_idx\` ON \`payload_locked_documents_rels\` (\`support_options_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_organizations_id_idx\` ON \`payload_locked_documents_rels\` (\`organizations_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_people_id_idx\` ON \`payload_locked_documents_rels\` (\`people_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_assets_id_idx\` ON \`payload_locked_documents_rels\` (\`assets_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_features_id_idx\` ON \`payload_locked_documents_rels\` (\`features_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_sections_id_idx\` ON \`payload_locked_documents_rels\` (\`sections_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_menus_id_idx\` ON \`payload_locked_documents_rels\` (\`menus_id\`);`)
  await db.run(sql`INSERT INTO catalogs_rels (parent_id, path, "order", catalogs_id)
    SELECT id, 'parents', 1, parent_id FROM catalogs WHERE parent_id IS NOT NULL;`)
  await db.run(sql`INSERT INTO products_rels (parent_id, path, "order", catalogs_id)
    SELECT products_id, 'catalogs', ROW_NUMBER() OVER (PARTITION BY products_id ORDER BY id), parent_id
    FROM catalogs_rels AS source WHERE path = 'products' AND products_id IS NOT NULL
    AND NOT EXISTS (SELECT 1 FROM products_rels AS dest WHERE dest.parent_id = source.products_id
      AND dest.path = 'catalogs');`)
}

// Drop new columns in place: rebuilding parent tables cascades into existing translations.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DELETE FROM products_rels WHERE path IN ('components', 'plans');`)
  await db.run(sql`DELETE FROM _products_v_rels WHERE path IN ('version.components', 'version.plans');`)
  await db.run(sql`DELETE FROM services_rels WHERE path = 'cases';`)
  await db.run(sql`DELETE FROM _services_v_rels WHERE path = 'version.cases';`)
  await db.run(sql`DROP INDEX _catalogs_v_rels_catalogs_id_idx;`)
  await db.run(sql`DROP INDEX _catalogs_v_rels_locale_idx;`)
  await db.run(sql`DROP INDEX _catalogs_v_rels_products_id_idx;`)
  await db.run(sql`DROP INDEX _catalogs_v_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX _catalogs_v_rels_users_id_idx;`)
  await db.run(sql`DROP INDEX _catalogs_v_version_version_contentful_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_audiences_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_industries_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_price_models_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_programming_languages_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_version_version_contentful_id_idx;`)
  await db.run(sql`DROP INDEX _products_v_version_version_license_idx;`)
  await db.run(sql`DROP INDEX _products_v_version_version_logo_asset_idx;`)
  await db.run(sql`DROP INDEX _resources_v_rels_features_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_rels_organizations_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_rels_people_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_version_version_contentful_id_idx;`)
  await db.run(sql`DROP INDEX _resources_v_version_version_resource_type_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_audiences_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_catalogs_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_organization_types_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_price_models_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_services_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX _services_v_version_version_contentful_id_idx;`)
  await db.run(sql`DROP INDEX catalogs_contentful_id_idx;`)
  await db.run(sql`DROP INDEX catalogs_rels_catalogs_id_idx;`)
  await db.run(sql`DROP INDEX catalogs_rels_locale_idx;`)
  await db.run(sql`DROP INDEX catalogs_rels_products_id_idx;`)
  await db.run(sql`DROP INDEX catalogs_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX catalogs_rels_users_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_assets_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_audiences_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_features_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_industries_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_licenses_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_media_types_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_menus_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_organization_types_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_organizations_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_pages_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_people_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_price_models_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_programming_languages_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_resource_types_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_sections_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_support_options_id_idx;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX products_contentful_id_idx;`)
  await db.run(sql`DROP INDEX products_license_idx;`)
  await db.run(sql`DROP INDEX products_logo_asset_idx;`)
  await db.run(sql`DROP INDEX products_rels_audiences_id_idx;`)
  await db.run(sql`DROP INDEX products_rels_industries_id_idx;`)
  await db.run(sql`DROP INDEX products_rels_price_models_id_idx;`)
  await db.run(sql`DROP INDEX products_rels_programming_languages_id_idx;`)
  await db.run(sql`DROP INDEX products_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX products_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX resources_contentful_id_idx;`)
  await db.run(sql`DROP INDEX resources_rels_features_id_idx;`)
  await db.run(sql`DROP INDEX resources_rels_organizations_id_idx;`)
  await db.run(sql`DROP INDEX resources_rels_people_id_idx;`)
  await db.run(sql`DROP INDEX resources_rels_resources_id_idx;`)
  await db.run(sql`DROP INDEX resources_rels_tags_id_idx;`)
  await db.run(sql`DROP INDEX resources_resource_type_idx;`)
  await db.run(sql`DROP INDEX services_contentful_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_audiences_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_catalogs_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_organization_types_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_price_models_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_services_id_idx;`)
  await db.run(sql`DROP INDEX services_rels_tags_id_idx;`)
  await db.run(sql`ALTER TABLE _catalogs_v DROP COLUMN version_contentful_id;`)
  await db.run(sql`DELETE FROM _catalogs_v_rels WHERE catalogs_id IS NOT NULL OR resources_id IS NOT NULL OR path IN ('recommendations','version.recommendations');`)
  await db.run(sql`ALTER TABLE _catalogs_v_rels DROP COLUMN catalogs_id;`)
  await db.run(sql`ALTER TABLE _catalogs_v_rels DROP COLUMN locale;`)
  await db.run(sql`ALTER TABLE _catalogs_v_rels DROP COLUMN resources_id;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_app_store;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_contentful_id;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_has_enterprise;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_license_additional;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_license_id;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_logo_asset_id;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_memory;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_production;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_storage;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_trademark_url;`)
  await db.run(sql`ALTER TABLE _products_v DROP COLUMN version_vcpu;`)
  await db.run(sql`ALTER TABLE _products_v_locales DROP COLUMN version_marketplace_content;`)
  await db.run(sql`ALTER TABLE _products_v_locales DROP COLUMN version_route_slug;`)
  await db.run(sql`ALTER TABLE _products_v_locales DROP COLUMN version_seo_description;`)
  await db.run(sql`ALTER TABLE _products_v_locales DROP COLUMN version_seo_title;`)
  await db.run(sql`DELETE FROM _products_v_rels WHERE audiences_id IS NOT NULL OR industries_id IS NOT NULL OR price_models_id IS NOT NULL OR programming_languages_id IS NOT NULL OR resources_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN audiences_id;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN industries_id;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN price_models_id;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN programming_languages_id;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN resources_id;`)
  await db.run(sql`ALTER TABLE _products_v_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE _resources_v DROP COLUMN version_contentful_id;`)
  await db.run(sql`ALTER TABLE _resources_v DROP COLUMN version_resource_type_id;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_download_url;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_image_url;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_marketplace_content;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_route_slug;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_seo_description;`)
  await db.run(sql`ALTER TABLE _resources_v_locales DROP COLUMN version_seo_title;`)
  await db.run(sql`DELETE FROM _resources_v_rels WHERE features_id IS NOT NULL OR organizations_id IS NOT NULL OR people_id IS NOT NULL OR resources_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE _resources_v_rels DROP COLUMN features_id;`)
  await db.run(sql`ALTER TABLE _resources_v_rels DROP COLUMN organizations_id;`)
  await db.run(sql`ALTER TABLE _resources_v_rels DROP COLUMN people_id;`)
  await db.run(sql`ALTER TABLE _resources_v_rels DROP COLUMN resources_id;`)
  await db.run(sql`ALTER TABLE _resources_v_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE _services_v DROP COLUMN version_contentful_id;`)
  await db.run(sql`ALTER TABLE _services_v DROP COLUMN version_hot;`)
  await db.run(sql`ALTER TABLE _services_v DROP COLUMN version_review;`)
  await db.run(sql`ALTER TABLE _services_v_locales DROP COLUMN version_buy_remark;`)
  await db.run(sql`ALTER TABLE _services_v_locales DROP COLUMN version_image_url;`)
  await db.run(sql`ALTER TABLE _services_v_locales DROP COLUMN version_seo_description;`)
  await db.run(sql`ALTER TABLE _services_v_locales DROP COLUMN version_seo_title;`)
  await db.run(sql`DELETE FROM _services_v_rels WHERE audiences_id IS NOT NULL OR catalogs_id IS NOT NULL OR organization_types_id IS NOT NULL OR price_models_id IS NOT NULL OR services_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN audiences_id;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN catalogs_id;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN organization_types_id;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN price_models_id;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN services_id;`)
  await db.run(sql`ALTER TABLE _services_v_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE catalogs DROP COLUMN contentful_id;`)
  await db.run(sql`DELETE FROM catalogs_rels WHERE catalogs_id IS NOT NULL OR resources_id IS NOT NULL OR path IN ('recommendations','version.recommendations');`)
  await db.run(sql`ALTER TABLE catalogs_rels DROP COLUMN catalogs_id;`)
  await db.run(sql`ALTER TABLE catalogs_rels DROP COLUMN locale;`)
  await db.run(sql`ALTER TABLE catalogs_rels DROP COLUMN resources_id;`)
  await db.run(sql`DELETE FROM payload_locked_documents_rels WHERE assets_id IS NOT NULL OR audiences_id IS NOT NULL OR features_id IS NOT NULL OR industries_id IS NOT NULL OR licenses_id IS NOT NULL OR media_types_id IS NOT NULL OR menus_id IS NOT NULL OR organization_types_id IS NOT NULL OR organizations_id IS NOT NULL OR pages_id IS NOT NULL OR people_id IS NOT NULL OR price_models_id IS NOT NULL OR programming_languages_id IS NOT NULL OR resource_types_id IS NOT NULL OR sections_id IS NOT NULL OR support_options_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN assets_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN audiences_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN features_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN industries_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN licenses_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN media_types_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN menus_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN organization_types_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN organizations_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN pages_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN people_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN price_models_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN programming_languages_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN resource_types_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN sections_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN support_options_id;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN app_store;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN contentful_id;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN has_enterprise;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN license_additional;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN license_id;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN logo_asset_id;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN memory;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN production;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN storage;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN trademark_url;`)
  await db.run(sql`ALTER TABLE products DROP COLUMN vcpu;`)
  await db.run(sql`ALTER TABLE products_locales DROP COLUMN marketplace_content;`)
  await db.run(sql`ALTER TABLE products_locales DROP COLUMN route_slug;`)
  await db.run(sql`ALTER TABLE products_locales DROP COLUMN seo_description;`)
  await db.run(sql`ALTER TABLE products_locales DROP COLUMN seo_title;`)
  await db.run(sql`DELETE FROM products_rels WHERE audiences_id IS NOT NULL OR industries_id IS NOT NULL OR price_models_id IS NOT NULL OR programming_languages_id IS NOT NULL OR resources_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN audiences_id;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN industries_id;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN price_models_id;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN programming_languages_id;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN resources_id;`)
  await db.run(sql`ALTER TABLE products_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE resources DROP COLUMN contentful_id;`)
  await db.run(sql`ALTER TABLE resources DROP COLUMN resource_type_id;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN download_url;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN image_url;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN marketplace_content;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN route_slug;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN seo_description;`)
  await db.run(sql`ALTER TABLE resources_locales DROP COLUMN seo_title;`)
  await db.run(sql`DELETE FROM resources_rels WHERE features_id IS NOT NULL OR organizations_id IS NOT NULL OR people_id IS NOT NULL OR resources_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE resources_rels DROP COLUMN features_id;`)
  await db.run(sql`ALTER TABLE resources_rels DROP COLUMN organizations_id;`)
  await db.run(sql`ALTER TABLE resources_rels DROP COLUMN people_id;`)
  await db.run(sql`ALTER TABLE resources_rels DROP COLUMN resources_id;`)
  await db.run(sql`ALTER TABLE resources_rels DROP COLUMN tags_id;`)
  await db.run(sql`ALTER TABLE services DROP COLUMN contentful_id;`)
  await db.run(sql`ALTER TABLE services DROP COLUMN hot;`)
  await db.run(sql`ALTER TABLE services DROP COLUMN review;`)
  await db.run(sql`ALTER TABLE services_locales DROP COLUMN buy_remark;`)
  await db.run(sql`ALTER TABLE services_locales DROP COLUMN image_url;`)
  await db.run(sql`ALTER TABLE services_locales DROP COLUMN seo_description;`)
  await db.run(sql`ALTER TABLE services_locales DROP COLUMN seo_title;`)
  await db.run(sql`DELETE FROM services_rels WHERE audiences_id IS NOT NULL OR catalogs_id IS NOT NULL OR organization_types_id IS NOT NULL OR price_models_id IS NOT NULL OR services_id IS NOT NULL OR tags_id IS NOT NULL;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN audiences_id;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN catalogs_id;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN organization_types_id;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN price_models_id;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN services_id;`)
  await db.run(sql`ALTER TABLE services_rels DROP COLUMN tags_id;`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_products_id_idx\` ON \`catalogs_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`catalogs_rels_users_id_idx\` ON \`catalogs_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_products_id_idx\` ON \`_catalogs_v_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`_catalogs_v_rels_users_id_idx\` ON \`_catalogs_v_rels\` (\`users_id\`);`)
  await db.run(sql`DROP TABLE _assets_v_locales;`)
  await db.run(sql`DROP TABLE _assets_v_rels;`)
  await db.run(sql`DROP TABLE _assets_v_texts;`)
  await db.run(sql`DROP TABLE _audiences_v_locales;`)
  await db.run(sql`DROP TABLE _audiences_v_rels;`)
  await db.run(sql`DROP TABLE _features_v_locales;`)
  await db.run(sql`DROP TABLE _features_v_rels;`)
  await db.run(sql`DROP TABLE _features_v_texts;`)
  await db.run(sql`DROP TABLE _features_v_version_links;`)
  await db.run(sql`DROP TABLE _industries_v_locales;`)
  await db.run(sql`DROP TABLE _industries_v_rels;`)
  await db.run(sql`DROP TABLE _licenses_v_locales;`)
  await db.run(sql`DROP TABLE _licenses_v_rels;`)
  await db.run(sql`DROP TABLE _media_types_v_locales;`)
  await db.run(sql`DROP TABLE _media_types_v_rels;`)
  await db.run(sql`DROP TABLE _menus_v_locales;`)
  await db.run(sql`DROP TABLE _menus_v_rels;`)
  await db.run(sql`DROP TABLE _organization_types_v_locales;`)
  await db.run(sql`DROP TABLE _organization_types_v_rels;`)
  await db.run(sql`DROP TABLE _organizations_v_locales;`)
  await db.run(sql`DROP TABLE _organizations_v_rels;`)
  await db.run(sql`DROP TABLE _pages_v_locales;`)
  await db.run(sql`DROP TABLE _pages_v_rels;`)
  await db.run(sql`DROP TABLE _people_v_locales;`)
  await db.run(sql`DROP TABLE _people_v_rels;`)
  await db.run(sql`DROP TABLE _people_v_texts;`)
  await db.run(sql`DROP TABLE _price_models_v_locales;`)
  await db.run(sql`DROP TABLE _price_models_v_rels;`)
  await db.run(sql`DROP TABLE _products_v_texts;`)
  await db.run(sql`DROP TABLE _products_v_version_distribution;`)
  await db.run(sql`DROP TABLE _products_v_version_faq;`)
  await db.run(sql`DROP TABLE _programming_languages_v_locales;`)
  await db.run(sql`DROP TABLE _programming_languages_v_rels;`)
  await db.run(sql`DROP TABLE _resource_types_v_locales;`)
  await db.run(sql`DROP TABLE _resource_types_v_rels;`)
  await db.run(sql`DROP TABLE _resources_v_texts;`)
  await db.run(sql`DROP TABLE _resources_v_version_actions;`)
  await db.run(sql`DROP TABLE _resources_v_version_feature_list;`)
  await db.run(sql`DROP TABLE _sections_v_locales;`)
  await db.run(sql`DROP TABLE _sections_v_rels;`)
  await db.run(sql`DROP TABLE _sections_v_texts;`)
  await db.run(sql`DROP TABLE _sections_v_version_buttons;`)
  await db.run(sql`DROP TABLE _sections_v_version_inputs;`)
  await db.run(sql`DROP TABLE _sections_v_version_links;`)
  await db.run(sql`DROP TABLE _services_v_texts;`)
  await db.run(sql`DROP TABLE _services_v_version_offers;`)
  await db.run(sql`DROP TABLE _services_v_version_tasks;`)
  await db.run(sql`DROP TABLE _services_v_version_values;`)
  await db.run(sql`DROP TABLE _support_options_v_locales;`)
  await db.run(sql`DROP TABLE _support_options_v_rels;`)
  await db.run(sql`DROP TABLE _tags_v_locales;`)
  await db.run(sql`DROP TABLE _tags_v_rels;`)
  await db.run(sql`DROP TABLE _tags_v_texts;`)
  await db.run(sql`DROP TABLE assets_locales;`)
  await db.run(sql`DROP TABLE assets_rels;`)
  await db.run(sql`DROP TABLE assets_texts;`)
  await db.run(sql`DROP TABLE audiences_locales;`)
  await db.run(sql`DROP TABLE audiences_rels;`)
  await db.run(sql`DROP TABLE features_links;`)
  await db.run(sql`DROP TABLE features_locales;`)
  await db.run(sql`DROP TABLE features_rels;`)
  await db.run(sql`DROP TABLE features_texts;`)
  await db.run(sql`DROP TABLE industries_locales;`)
  await db.run(sql`DROP TABLE industries_rels;`)
  await db.run(sql`DROP TABLE licenses_locales;`)
  await db.run(sql`DROP TABLE licenses_rels;`)
  await db.run(sql`DROP TABLE media_types_locales;`)
  await db.run(sql`DROP TABLE media_types_rels;`)
  await db.run(sql`DROP TABLE menus_locales;`)
  await db.run(sql`DROP TABLE menus_rels;`)
  await db.run(sql`DROP TABLE organization_types_locales;`)
  await db.run(sql`DROP TABLE organization_types_rels;`)
  await db.run(sql`DROP TABLE organizations_locales;`)
  await db.run(sql`DROP TABLE organizations_rels;`)
  await db.run(sql`DROP TABLE pages_locales;`)
  await db.run(sql`DROP TABLE pages_rels;`)
  await db.run(sql`DROP TABLE people_locales;`)
  await db.run(sql`DROP TABLE people_rels;`)
  await db.run(sql`DROP TABLE people_texts;`)
  await db.run(sql`DROP TABLE price_models_locales;`)
  await db.run(sql`DROP TABLE price_models_rels;`)
  await db.run(sql`DROP TABLE products_distribution;`)
  await db.run(sql`DROP TABLE products_faq;`)
  await db.run(sql`DROP TABLE products_texts;`)
  await db.run(sql`DROP TABLE programming_languages_locales;`)
  await db.run(sql`DROP TABLE programming_languages_rels;`)
  await db.run(sql`DROP TABLE resource_types_locales;`)
  await db.run(sql`DROP TABLE resource_types_rels;`)
  await db.run(sql`DROP TABLE resources_actions;`)
  await db.run(sql`DROP TABLE resources_feature_list;`)
  await db.run(sql`DROP TABLE resources_texts;`)
  await db.run(sql`DROP TABLE sections_buttons;`)
  await db.run(sql`DROP TABLE sections_inputs;`)
  await db.run(sql`DROP TABLE sections_links;`)
  await db.run(sql`DROP TABLE sections_locales;`)
  await db.run(sql`DROP TABLE sections_rels;`)
  await db.run(sql`DROP TABLE sections_texts;`)
  await db.run(sql`DROP TABLE services_offers;`)
  await db.run(sql`DROP TABLE services_tasks;`)
  await db.run(sql`DROP TABLE services_texts;`)
  await db.run(sql`DROP TABLE services_values;`)
  await db.run(sql`DROP TABLE support_options_locales;`)
  await db.run(sql`DROP TABLE support_options_rels;`)
  await db.run(sql`DROP TABLE tags_locales;`)
  await db.run(sql`DROP TABLE tags_rels;`)
  await db.run(sql`DROP TABLE tags_texts;`)
  await db.run(sql`DROP TABLE _assets_v;`)
  await db.run(sql`DROP TABLE _audiences_v;`)
  await db.run(sql`DROP TABLE _features_v;`)
  await db.run(sql`DROP TABLE _industries_v;`)
  await db.run(sql`DROP TABLE _licenses_v;`)
  await db.run(sql`DROP TABLE _media_types_v;`)
  await db.run(sql`DROP TABLE _menus_v;`)
  await db.run(sql`DROP TABLE _organization_types_v;`)
  await db.run(sql`DROP TABLE _organizations_v;`)
  await db.run(sql`DROP TABLE _pages_v;`)
  await db.run(sql`DROP TABLE _people_v;`)
  await db.run(sql`DROP TABLE _price_models_v;`)
  await db.run(sql`DROP TABLE _programming_languages_v;`)
  await db.run(sql`DROP TABLE _resource_types_v;`)
  await db.run(sql`DROP TABLE _sections_v;`)
  await db.run(sql`DROP TABLE _support_options_v;`)
  await db.run(sql`DROP TABLE _tags_v;`)
  await db.run(sql`DROP TABLE audiences;`)
  await db.run(sql`DROP TABLE features;`)
  await db.run(sql`DROP TABLE industries;`)
  await db.run(sql`DROP TABLE licenses;`)
  await db.run(sql`DROP TABLE media_types;`)
  await db.run(sql`DROP TABLE menus;`)
  await db.run(sql`DROP TABLE pages;`)
  await db.run(sql`DROP TABLE people;`)
  await db.run(sql`DROP TABLE price_models;`)
  await db.run(sql`DROP TABLE programming_languages;`)
  await db.run(sql`DROP TABLE resource_types;`)
  await db.run(sql`DROP TABLE sections;`)
  await db.run(sql`DROP TABLE support_options;`)
  await db.run(sql`DROP TABLE tags;`)
  await db.run(sql`DROP TABLE organizations;`)
  await db.run(sql`DROP TABLE assets;`)
  await db.run(sql`DROP TABLE organization_types;`)
}
