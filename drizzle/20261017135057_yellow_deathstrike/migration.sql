CREATE TABLE "users" (
	"id" serial PRIMARY KEY,
	"email" text NOT NULL UNIQUE,
	"name" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
