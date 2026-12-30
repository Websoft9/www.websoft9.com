import * as migration_20261217_092936_initial from './20261217_092936_initial';
import * as migration_20261218_024740_multilingual_catalog from './20261218_024740_multilingual_catalog';
import * as migration_20261218_035002_editorial_media from './20261218_035002_editorial_media';
import * as migration_20261219_010000_route_slug_indexes from './20261219_010000_route_slug_indexes';
import * as migration_20261230_094044_homepage_globals from './20261230_094044_homepage_globals';
import * as migration_20261230_152307_site_announcement from './20261230_152307_site_announcement';

export const migrations = [
  {
    up: migration_20261217_092936_initial.up,
    down: migration_20261217_092936_initial.down,
    name: '20261217_092936_initial',
  },
  {
    up: migration_20261218_024740_multilingual_catalog.up,
    down: migration_20261218_024740_multilingual_catalog.down,
    name: '20261218_024740_multilingual_catalog',
  },
  {
    up: migration_20261218_035002_editorial_media.up,
    down: migration_20261218_035002_editorial_media.down,
    name: '20261218_035002_editorial_media',
  },
  {
    up: migration_20261219_010000_route_slug_indexes.up,
    down: migration_20261219_010000_route_slug_indexes.down,
    name: '20261219_010000_route_slug_indexes',
  },
  {
    up: migration_20261230_094044_homepage_globals.up,
    down: migration_20261230_094044_homepage_globals.down,
    name: '20261230_094044_homepage_globals'
  },
  {
    up: migration_20261230_152307_site_announcement.up,
    down: migration_20261230_152307_site_announcement.down,
    name: '20261230_152307_site_announcement',
  },
];
