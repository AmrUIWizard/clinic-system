CREATE TABLE "app_user" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" "citext" NOT NULL,
	"phone" text,
	"language" text DEFAULT 'ar' NOT NULL,
	"is_owner" boolean DEFAULT false NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"deactivated_at" timestamp with time zone,
	"joined_on" date DEFAULT now() NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "app_user_language_check" CHECK ("app_user"."language" in ('ar', 'en'))
);
--> statement-breakpoint
CREATE TABLE "branch_member" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" uuid NOT NULL,
	"branch_id" uuid NOT NULL,
	"role" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"deactivated_at" timestamp with time zone,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "branch_member_role_check" CHECK ("branch_member"."role" in ('receptionist_admin', 'receptionist', 'doctor', 'accountant'))
);
--> statement-breakpoint
CREATE TABLE "credential" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"password_hash" text NOT NULL,
	"password_changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "branch" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name_ar" text NOT NULL,
	"name_en" text NOT NULL,
	"address" text NOT NULL,
	"phone" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"deactivated_at" timestamp with time zone,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "field" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name_ar" text NOT NULL,
	"name_en" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"deactivated_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visit_type" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"name_ar" text NOT NULL,
	"name_en" text NOT NULL,
	"default_minutes" smallint NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"deactivated_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "visit_type_code_check" CHECK ("visit_type"."code" in ('new', 'follow_up', 'procedure')),
	CONSTRAINT "visit_type_default_minutes_check" CHECK ("visit_type"."default_minutes" > 0)
);
--> statement-breakpoint
ALTER TABLE "branch_member" ADD CONSTRAINT "branch_member_user_id_app_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."app_user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "branch_member" ADD CONSTRAINT "branch_member_branch_id_branch_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branch"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credential" ADD CONSTRAINT "credential_user_id_app_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."app_user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "app_user_email_key" ON "app_user" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "app_user_one_owner_key" ON "app_user" USING btree ("is_owner") WHERE "app_user"."is_owner";--> statement-breakpoint
CREATE INDEX "app_user_name_trgm_idx" ON "app_user" USING gin ("name" gin_trgm_ops);--> statement-breakpoint
CREATE INDEX "app_user_phone_idx" ON "app_user" USING btree ("phone");--> statement-breakpoint
CREATE UNIQUE INDEX "branch_member_user_branch_key" ON "branch_member" USING btree ("user_id","branch_id");--> statement-breakpoint
CREATE INDEX "branch_member_branch_role_idx" ON "branch_member" USING btree ("branch_id","role") WHERE "branch_member"."active";--> statement-breakpoint
CREATE UNIQUE INDEX "branch_name_ar_key" ON "branch" USING btree (lower("name_ar"));--> statement-breakpoint
CREATE UNIQUE INDEX "branch_name_en_key" ON "branch" USING btree (lower("name_en"));--> statement-breakpoint
CREATE UNIQUE INDEX "field_name_ar_key" ON "field" USING btree (lower("name_ar"));--> statement-breakpoint
CREATE UNIQUE INDEX "field_name_en_key" ON "field" USING btree (lower("name_en"));--> statement-breakpoint
CREATE UNIQUE INDEX "visit_type_code_key" ON "visit_type" USING btree ("code");