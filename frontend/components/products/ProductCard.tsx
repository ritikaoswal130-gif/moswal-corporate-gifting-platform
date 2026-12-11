import Link from "next/link";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import StarRating from "@/components/products/StarRating";
import { getCategorySlug } from "@/lib/catalog";
import { SHOW_PRICES } from "@/lib/features";
import { priceText } from "@/lib/price-ranges";
import type { CatalogProduct } from "@/types/product";

export default function ProductCard({ product }: { product: CatalogProduct }) {
  const price = SHOW_PRICES ? priceText(product) : null;
  return (
    <Link
      href={`/products/${getCategorySlug(product.category)}/${product.slug}`}
      className="block group h-full border border-slate-200 rounded-2xl sm:rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 bg-white"
    >
      <div className="h-36 sm:h-56 relative overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={product.image_path}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-3 sm:p-6">
        <p className="text-xs sm:text-sm text-blue-600 mb-1 sm:mb-2 truncate">{product.brand || product.category}</p>
        <h3 className="text-sm sm:text-lg font-semibold text-slate-900 line-clamp-2">{product.name}</h3>
        {SHOW_PRICES && (
          <p className={`mt-2 sm:mt-3 text-sm sm:text-base font-semibold ${price ? "text-slate-900" : "text-slate-400"}`}>
            {price ?? "Price on request"}
          </p>
        )}
        <div className="mt-1 min-h-[1.25rem]">
          <StarRating value={product.avg_rating ?? 0} count={product.review_count} />
        </div>
        <div className="flex gap-1.5 sm:gap-2 mt-3 sm:mt-4 flex-wrap">
          <span className="text-[11px] sm:text-xs bg-blue-50 text-blue-600 px-2 sm:px-3 py-1 rounded-full">MOQ {product.moq}+</span>
          {product.customization_options && (
            <span className="text-[11px] sm:text-xs bg-slate-100 text-slate-700 px-2 sm:px-3 py-1 rounded-full">Custom Branding</span>
          )}
        </div>
      </div>
    </Link>
  );
}
