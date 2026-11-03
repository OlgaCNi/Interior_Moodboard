-- DropForeignKey
ALTER TABLE "MoodboardItem" DROP CONSTRAINT "MoodboardItem_product_id_fkey";

-- AddForeignKey
ALTER TABLE "MoodboardItem" ADD CONSTRAINT "MoodboardItem_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
