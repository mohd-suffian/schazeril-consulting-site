import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_insights_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__insights_v_version_category" AS ENUM('ei', 'oi', 'ar', 'pv', 'fw');
  CREATE TYPE "public"."enum__insights_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_books_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__books_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_podcasts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__podcasts_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "_insights_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_body" jsonb,
  	"version_cover_id" integer,
  	"version_external_url" varchar,
  	"version_slug" varchar,
  	"version_published_date" timestamp(3) with time zone,
  	"version_category" "enum__insights_v_version_category" DEFAULT 'ei',
  	"version_label" varchar,
  	"version_format" varchar,
  	"version_featured" boolean,
  	"version_show_on_home" boolean,
  	"version_sample" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__insights_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "books_purchase_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "books" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"cover_id" integer,
  	"synopsis" varchar,
  	"slug" varchar,
  	"order" numeric DEFAULT 10,
  	"sample" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_books_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_books_v_version_purchase_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_books_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_subtitle" varchar,
  	"version_cover_id" integer,
  	"version_synopsis" varchar,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 10,
  	"version_sample" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__books_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "podcasts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"youtube_url" varchar,
  	"description" varchar,
  	"published_date" timestamp(3) with time zone,
  	"show_on_home" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_podcasts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_podcasts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_youtube_url" varchar,
  	"version_description" varchar,
  	"version_published_date" timestamp(3) with time zone,
  	"version_show_on_home" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__podcasts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE text;
  DROP TYPE "public"."enum_page_copy_page";
  CREATE TYPE "public"."enum_page_copy_page" AS ENUM('home', 'ideas', 'books', 'podcasts', 'diagnosis', 'dialogue', 'transform', 'about', 'founder', 'contact', 'privacy', 'confidentiality', 'terms');
  ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE "public"."enum_page_copy_page" USING "page"::"public"."enum_page_copy_page";
  ALTER TABLE "insights" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "summary" DROP NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "category" SET DEFAULT 'ei';
  ALTER TABLE "insights" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "insights" ADD COLUMN "body" jsonb;
  ALTER TABLE "insights" ADD COLUMN "cover_id" integer;
  ALTER TABLE "insights" ADD COLUMN "slug" varchar;
  ALTER TABLE "insights" ADD COLUMN "published_date" timestamp(3) with time zone;
  ALTER TABLE "insights" ADD COLUMN "_status" "enum_insights_status" DEFAULT 'draft';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "books_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "podcasts_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "advisory_one_pager_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "ga_measurement_id" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "starter_content_version" numeric DEFAULT 0;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_parent_id_insights_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "books_purchase_links" ADD CONSTRAINT "books_purchase_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books" ADD CONSTRAINT "books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v_version_purchase_links" ADD CONSTRAINT "_books_v_version_purchase_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_parent_id_books_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."books"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_podcasts_v" ADD CONSTRAINT "_podcasts_v_parent_id_podcasts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."podcasts"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_insights_v_parent_idx" ON "_insights_v" USING btree ("parent_id");
  CREATE INDEX "_insights_v_version_version_cover_idx" ON "_insights_v" USING btree ("version_cover_id");
  CREATE INDEX "_insights_v_version_version_slug_idx" ON "_insights_v" USING btree ("version_slug");
  CREATE INDEX "_insights_v_version_version_updated_at_idx" ON "_insights_v" USING btree ("version_updated_at");
  CREATE INDEX "_insights_v_version_version_created_at_idx" ON "_insights_v" USING btree ("version_created_at");
  CREATE INDEX "_insights_v_version_version__status_idx" ON "_insights_v" USING btree ("version__status");
  CREATE INDEX "_insights_v_created_at_idx" ON "_insights_v" USING btree ("created_at");
  CREATE INDEX "_insights_v_updated_at_idx" ON "_insights_v" USING btree ("updated_at");
  CREATE INDEX "_insights_v_latest_idx" ON "_insights_v" USING btree ("latest");
  CREATE INDEX "books_purchase_links_order_idx" ON "books_purchase_links" USING btree ("_order");
  CREATE INDEX "books_purchase_links_parent_id_idx" ON "books_purchase_links" USING btree ("_parent_id");
  CREATE INDEX "books_cover_idx" ON "books" USING btree ("cover_id");
  CREATE UNIQUE INDEX "books_slug_idx" ON "books" USING btree ("slug");
  CREATE INDEX "books_updated_at_idx" ON "books" USING btree ("updated_at");
  CREATE INDEX "books_created_at_idx" ON "books" USING btree ("created_at");
  CREATE INDEX "books__status_idx" ON "books" USING btree ("_status");
  CREATE INDEX "_books_v_version_purchase_links_order_idx" ON "_books_v_version_purchase_links" USING btree ("_order");
  CREATE INDEX "_books_v_version_purchase_links_parent_id_idx" ON "_books_v_version_purchase_links" USING btree ("_parent_id");
  CREATE INDEX "_books_v_parent_idx" ON "_books_v" USING btree ("parent_id");
  CREATE INDEX "_books_v_version_version_cover_idx" ON "_books_v" USING btree ("version_cover_id");
  CREATE INDEX "_books_v_version_version_slug_idx" ON "_books_v" USING btree ("version_slug");
  CREATE INDEX "_books_v_version_version_updated_at_idx" ON "_books_v" USING btree ("version_updated_at");
  CREATE INDEX "_books_v_version_version_created_at_idx" ON "_books_v" USING btree ("version_created_at");
  CREATE INDEX "_books_v_version_version__status_idx" ON "_books_v" USING btree ("version__status");
  CREATE INDEX "_books_v_created_at_idx" ON "_books_v" USING btree ("created_at");
  CREATE INDEX "_books_v_updated_at_idx" ON "_books_v" USING btree ("updated_at");
  CREATE INDEX "_books_v_latest_idx" ON "_books_v" USING btree ("latest");
  CREATE INDEX "podcasts_updated_at_idx" ON "podcasts" USING btree ("updated_at");
  CREATE INDEX "podcasts_created_at_idx" ON "podcasts" USING btree ("created_at");
  CREATE INDEX "podcasts__status_idx" ON "podcasts" USING btree ("_status");
  CREATE INDEX "_podcasts_v_parent_idx" ON "_podcasts_v" USING btree ("parent_id");
  CREATE INDEX "_podcasts_v_version_version_updated_at_idx" ON "_podcasts_v" USING btree ("version_updated_at");
  CREATE INDEX "_podcasts_v_version_version_created_at_idx" ON "_podcasts_v" USING btree ("version_created_at");
  CREATE INDEX "_podcasts_v_version_version__status_idx" ON "_podcasts_v" USING btree ("version__status");
  CREATE INDEX "_podcasts_v_created_at_idx" ON "_podcasts_v" USING btree ("created_at");
  CREATE INDEX "_podcasts_v_updated_at_idx" ON "_podcasts_v" USING btree ("updated_at");
  CREATE INDEX "_podcasts_v_latest_idx" ON "_podcasts_v" USING btree ("latest");
  ALTER TABLE "insights" ADD CONSTRAINT "insights_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_podcasts_fk" FOREIGN KEY ("podcasts_id") REFERENCES "public"."podcasts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_advisory_one_pager_id_media_id_fk" FOREIGN KEY ("advisory_one_pager_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "insights_cover_idx" ON "insights" USING btree ("cover_id");
  CREATE UNIQUE INDEX "insights_slug_idx" ON "insights" USING btree ("slug");
  CREATE INDEX "insights__status_idx" ON "insights" USING btree ("_status");
  CREATE INDEX "payload_locked_documents_rels_books_id_idx" ON "payload_locked_documents_rels" USING btree ("books_id");
  CREATE INDEX "payload_locked_documents_rels_podcasts_id_idx" ON "payload_locked_documents_rels" USING btree ("podcasts_id");
  CREATE INDEX "site_settings_advisory_one_pager_idx" ON "site_settings" USING btree ("advisory_one_pager_id");
  -- Data: keep cards that were live before drafts existed live, and give them a date (KL Tech, hand-added).
  UPDATE "insights" SET "_status" = 'published' WHERE "published" = true;
  UPDATE "insights" SET "published_date" = "created_at" WHERE "published_date" IS NULL;
  ALTER TABLE "insights" DROP COLUMN "published";
  ALTER TABLE "insights" DROP COLUMN "order";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_insights_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books_purchase_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v_version_purchase_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "podcasts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_podcasts_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_insights_v" CASCADE;
  DROP TABLE "books_purchase_links" CASCADE;
  DROP TABLE "books" CASCADE;
  DROP TABLE "_books_v_version_purchase_links" CASCADE;
  DROP TABLE "_books_v" CASCADE;
  DROP TABLE "podcasts" CASCADE;
  DROP TABLE "_podcasts_v" CASCADE;
  ALTER TABLE "insights" DROP CONSTRAINT "insights_cover_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_books_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_podcasts_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_advisory_one_pager_id_media_id_fk";
  
  ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE text;
  DROP TYPE "public"."enum_page_copy_page";
  CREATE TYPE "public"."enum_page_copy_page" AS ENUM('about', 'confidentiality', 'contact', 'diagnosis', 'dialogue', 'ideas', 'home', 'privacy', 'programme-transformation-orchestration-lab', 'situation-decisions', 'situation-growth', 'situation-performance', 'situation-transformation', 'terms', 'transform');
  ALTER TABLE "page_copy" ALTER COLUMN "page" SET DATA TYPE "public"."enum_page_copy_page" USING "page"::"public"."enum_page_copy_page";
  DROP INDEX "insights_cover_idx";
  DROP INDEX "insights_slug_idx";
  DROP INDEX "insights__status_idx";
  DROP INDEX "payload_locked_documents_rels_books_id_idx";
  DROP INDEX "payload_locked_documents_rels_podcasts_id_idx";
  DROP INDEX "site_settings_advisory_one_pager_idx";
  ALTER TABLE "insights" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "summary" SET NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "category" DROP DEFAULT;
  ALTER TABLE "insights" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "insights" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "insights" ADD COLUMN "published" boolean DEFAULT true;
  ALTER TABLE "insights" ADD COLUMN "order" numeric DEFAULT 100;
  ALTER TABLE "insights" DROP COLUMN "body";
  ALTER TABLE "insights" DROP COLUMN "cover_id";
  ALTER TABLE "insights" DROP COLUMN "slug";
  ALTER TABLE "insights" DROP COLUMN "published_date";
  ALTER TABLE "insights" DROP COLUMN "_status";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "books_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "podcasts_id";
  ALTER TABLE "site_settings" DROP COLUMN "advisory_one_pager_id";
  ALTER TABLE "site_settings" DROP COLUMN "ga_measurement_id";
  ALTER TABLE "site_settings" DROP COLUMN "starter_content_version";
  DROP TYPE "public"."enum_insights_status";
  DROP TYPE "public"."enum__insights_v_version_category";
  DROP TYPE "public"."enum__insights_v_version_status";
  DROP TYPE "public"."enum_books_status";
  DROP TYPE "public"."enum__books_v_version_status";
  DROP TYPE "public"."enum_podcasts_status";
  DROP TYPE "public"."enum__podcasts_v_version_status";`)
}
