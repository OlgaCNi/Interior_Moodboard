-- CreateTable
CREATE TABLE "InspirationImage" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "src" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "InspirationImage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "InspirationImage_user_id_idx" ON "InspirationImage"("user_id");

-- AddForeignKey
ALTER TABLE "InspirationImage" ADD CONSTRAINT "InspirationImage_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
