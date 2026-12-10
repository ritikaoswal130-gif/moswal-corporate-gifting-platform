-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "image_url" TEXT,
ADD COLUMN     "sort_order" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "group_name" TEXT,
ADD COLUMN     "price_unit" TEXT NOT NULL DEFAULT 'Piece',
ADD COLUMN     "specifications" JSONB;

-- AlterTable
ALTER TABLE "ProductImage" ADD COLUMN     "public_id" TEXT;

-- CreateIndex
CREATE INDEX "Product_active_updated_at_idx" ON "Product"("active", "updated_at");

