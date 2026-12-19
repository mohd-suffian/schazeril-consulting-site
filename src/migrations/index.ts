import * as migration_20261218_113513_initial from './20261218_113513_initial';
import * as migration_20261218_125134_starter_content_flag from './20261218_125134_starter_content_flag';
import * as migration_20261218_235548_phase1_sow_pages from './20261218_235548_phase1_sow_pages';

export const migrations = [
  {
    up: migration_20261218_113513_initial.up,
    down: migration_20261218_113513_initial.down,
    name: '20261218_113513_initial',
  },
  {
    up: migration_20261218_125134_starter_content_flag.up,
    down: migration_20261218_125134_starter_content_flag.down,
    name: '20261218_125134_starter_content_flag',
  },
  {
    up: migration_20261218_235548_phase1_sow_pages.up,
    down: migration_20261218_235548_phase1_sow_pages.down,
    name: '20261218_235548_phase1_sow_pages'
  },
];
