import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "insights" ADD COLUMN "order" numeric;
  ALTER TABLE "_insights_v" ADD COLUMN "version_order" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "insights" DROP COLUMN "order";
  ALTER TABLE "_insights_v" DROP COLUMN "version_order";`)
}
