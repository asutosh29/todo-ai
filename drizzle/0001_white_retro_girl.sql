ALTER TABLE "todos" ALTER COLUMN "createdAt" SET DATA TYPE timestamp;--> statement-breakpoint
ALTER TABLE "todos" ALTER COLUMN "createdAt" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "todos" ALTER COLUMN "createdAt" DROP NOT NULL;