import * as migration_20261217_092936_initial from './20261217_092936_initial';
import * as migration_20261218_024740_multilingual_catalog from './20261218_024740_multilingual_catalog';
import * as migration_20261218_035002_editorial_media from './20261218_035002_editorial_media';
import * as migration_20261219_010000_route_slug_indexes from './20261219_010000_route_slug_indexes';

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
    name: '20261218_035002_editorial_media'
  },
  {
    up: migration_20261219_010000_route_slug_indexes.up,
    down: migration_20261219_010000_route_slug_indexes.down,
    name: '20261219_010000_route_slug_indexes'
  },
];
