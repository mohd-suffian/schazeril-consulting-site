import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "confirmation_email_enabled" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "confirmation_email_subject" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "confirmation_email_message" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "confirmation_email_enabled";
  ALTER TABLE "site_settings" DROP COLUMN "confirmation_email_subject";
  ALTER TABLE "site_settings" DROP COLUMN "confirmation_email_message";`)
}
