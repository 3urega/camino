-- CreateEnum
CREATE TYPE "EditorialModalitySlug" AS ENUM ('principiante', 'medio', 'avanzado', 'experto');

-- CreateEnum
CREATE TYPE "EditorialBlockKind" AS ENUM ('teaching', 'practice', 'affirmation', 'challenge', 'meditation', 'other');

-- CreateEnum
CREATE TYPE "EditorialMediaType" AS ENUM ('image', 'audio', 'video');

-- CreateTable
CREATE TABLE "EditorialProgram" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EditorialProgram_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EditorialDay" (
    "id" TEXT NOT NULL,
    "programId" TEXT NOT NULL,
    "ordinal" INTEGER NOT NULL,
    "title" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EditorialDay_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EditorialDayModality" (
    "id" TEXT NOT NULL,
    "dayId" TEXT NOT NULL,
    "slug" "EditorialModalitySlug" NOT NULL,
    "title" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EditorialDayModality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EditorialContentBlock" (
    "id" TEXT NOT NULL,
    "modalityId" TEXT NOT NULL,
    "kind" "EditorialBlockKind" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "title" TEXT,
    "body" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EditorialContentBlock_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EditorialMediaReference" (
    "id" TEXT NOT NULL,
    "blockId" TEXT NOT NULL,
    "mediaType" "EditorialMediaType" NOT NULL,
    "relativePath" TEXT NOT NULL,
    "version" TEXT NOT NULL DEFAULT 'v1',
    "label" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EditorialMediaReference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EditorialProgram_slug_key" ON "EditorialProgram"("slug");

-- CreateIndex
CREATE INDEX "EditorialDay_programId_idx" ON "EditorialDay"("programId");

-- CreateIndex
CREATE UNIQUE INDEX "EditorialDay_programId_ordinal_key" ON "EditorialDay"("programId", "ordinal");

-- CreateIndex
CREATE INDEX "EditorialDayModality_dayId_idx" ON "EditorialDayModality"("dayId");

-- CreateIndex
CREATE UNIQUE INDEX "EditorialDayModality_dayId_slug_key" ON "EditorialDayModality"("dayId", "slug");

-- CreateIndex
CREATE INDEX "EditorialContentBlock_modalityId_sortOrder_idx" ON "EditorialContentBlock"("modalityId", "sortOrder");

-- CreateIndex
CREATE INDEX "EditorialMediaReference_blockId_idx" ON "EditorialMediaReference"("blockId");

-- AddForeignKey
ALTER TABLE "EditorialDay" ADD CONSTRAINT "EditorialDay_programId_fkey" FOREIGN KEY ("programId") REFERENCES "EditorialProgram"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EditorialDayModality" ADD CONSTRAINT "EditorialDayModality_dayId_fkey" FOREIGN KEY ("dayId") REFERENCES "EditorialDay"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EditorialContentBlock" ADD CONSTRAINT "EditorialContentBlock_modalityId_fkey" FOREIGN KEY ("modalityId") REFERENCES "EditorialDayModality"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EditorialMediaReference" ADD CONSTRAINT "EditorialMediaReference_blockId_fkey" FOREIGN KEY ("blockId") REFERENCES "EditorialContentBlock"("id") ON DELETE CASCADE ON UPDATE CASCADE;
