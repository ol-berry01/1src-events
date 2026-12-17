/*
  Warnings:

  - A unique constraint covering the columns `[check_in_token]` on the table `events` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "AttendanceMethod" AS ENUM ('qr', 'organiser');

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "check_in_token" TEXT;

-- CreateTable
CREATE TABLE "event_attendances" (
    "id" UUID NOT NULL,
    "event_id" UUID NOT NULL,
    "user_id" TEXT,
    "name" TEXT NOT NULL,
    "email_normalized" TEXT NOT NULL,
    "method" "AttendanceMethod" NOT NULL,
    "recorded_by_user_id" TEXT,
    "attended_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "event_attendances_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_attendance_user" ON "event_attendances"("user_id", "attended_at" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "event_attendances_event_id_user_id_key" ON "event_attendances"("event_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "event_attendances_event_id_email_normalized_key" ON "event_attendances"("event_id", "email_normalized");

-- CreateIndex
CREATE UNIQUE INDEX "events_check_in_token_key" ON "events"("check_in_token");

-- AddForeignKey
ALTER TABLE "event_attendances" ADD CONSTRAINT "event_attendances_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE;
