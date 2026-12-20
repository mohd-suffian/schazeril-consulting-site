import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "insights" ADD COLUMN "pdf_id" integer;
  ALTER TABLE "_insights_v" ADD COLUMN "version_pdf_id" integer;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_pdf_id_media_id_fk" FOREIGN KEY ("pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_pdf_id_media_id_fk" FOREIGN KEY ("version_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "insights_pdf_idx" ON "insights" USING btree ("pdf_id");
  CREATE INDEX "_insights_v_version_version_pdf_idx" ON "_insights_v" USING btree ("version_pdf_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "insights" DROP CONSTRAINT "insights_pdf_id_media_id_fk";
  
  ALTER TABLE "_insights_v" DROP CONSTRAINT "_insights_v_version_pdf_id_media_id_fk";
  
  DROP INDEX "insights_pdf_idx";
  DROP INDEX "_insights_v_version_version_pdf_idx";
  ALTER TABLE "insights" DROP COLUMN "pdf_id";
  ALTER TABLE "_insights_v" DROP COLUMN "version_pdf_id";`)
}
