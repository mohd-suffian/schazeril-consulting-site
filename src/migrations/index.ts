import * as migration_20261218_113513_initial from './20261218_113513_initial';
import * as migration_20261218_125134_starter_content_flag from './20261218_125134_starter_content_flag';
import * as migration_20261218_235548_phase1_sow_pages from './20261218_235548_phase1_sow_pages';
import * as migration_20261220_170723_insight_order from './20261220_170723_insight_order';
import * as migration_20261220_174422_insight_pdf from './20261220_174422_insight_pdf';
import * as migration_20261223_040551_capability_page from './20261223_040551_capability_page';
import * as migration_20261223_173506_confirmation_email from './20261223_173506_confirmation_email';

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
    name: '20261218_235548_phase1_sow_pages',
  },
  {
    up: migration_20261220_170723_insight_order.up,
    down: migration_20261220_170723_insight_order.down,
    name: '20261220_170723_insight_order',
  },
  {
    up: migration_20261220_174422_insight_pdf.up,
    down: migration_20261220_174422_insight_pdf.down,
    name: '20261220_174422_insight_pdf',
  },
  {
    up: migration_20261223_040551_capability_page.up,
    down: migration_20261223_040551_capability_page.down,
    name: '20261223_040551_capability_page',
  },
  {
    up: migration_20261223_173506_confirmation_email.up,
    down: migration_20261223_173506_confirmation_email.down,
    name: '20261223_173506_confirmation_email'
  },
];
