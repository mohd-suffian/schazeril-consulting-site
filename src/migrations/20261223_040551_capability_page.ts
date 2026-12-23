import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_page_copy_page" ADD VALUE 'capability' BEFORE 'about';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "page_copy" WHERE "page" = 'capability';
   ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE text;
  DROP TYPE "public"."enum_page_copy_page";
  CREATE TYPE "public"."enum_page_copy_page" AS ENUM('home', 'ideas', 'books', 'podcasts', 'diagnosis', 'dialogue', 'transform', 'about', 'founder', 'contact', 'privacy', 'confidentiality', 'terms');
  ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE "public"."enum_page_copy_page" USING "page"::"public"."enum_page_copy_page";`)
}
