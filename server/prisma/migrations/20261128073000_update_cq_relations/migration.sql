-- DropForeignKey
ALTER TABLE "cq_questions" DROP CONSTRAINT "cq_questions_stimulusId_fkey";

-- AlterTable
ALTER TABLE "cq_parts" ADD COLUMN     "marks" INTEGER NOT NULL DEFAULT 1;

-- AddForeignKey
ALTER TABLE "cq_questions" ADD CONSTRAINT "cq_questions_stimulusId_fkey" FOREIGN KEY ("stimulusId") REFERENCES "stimulus"("id") ON DELETE SET NULL ON UPDATE CASCADE;
