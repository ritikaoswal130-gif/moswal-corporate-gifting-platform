-- "Shop by price" tag (slug such as '201-500'); no price is stored
ALTER TABLE "Product" ADD COLUMN "price_range" TEXT;
CREATE INDEX "Product_price_range_idx" ON "Product"("price_range");
