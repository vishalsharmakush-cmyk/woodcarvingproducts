import { adminGetProducts } from "@/actions/products";
import { getImageUrl } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUS_STYLES: Record<string, string> = {
  live:     "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft:    "bg-silver/10 text-silver border-silver/20",
  archived: "bg-red-50 text-red-600 border-red-200",
};

export default async function AdminProductsPage() {
  const { data: products } = await adminGetProducts();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl text-obsidian">Products</h1>
        <Link href="/admin/products/new">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-white border border-silver/10 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[80px_1fr_130px_90px_80px_100px] gap-4 p-4 border-b border-silver/10 text-xs uppercase tracking-wider text-silver">
          <span>Image</span>
          <span>Product</span>
          <span>Category</span>
          <span>Status</span>
          <span>Featured</span>
          <span>Date</span>
        </div>

        {products.map((product) => (
          <Link
            key={product.id}
            href={`/admin/products/${product.id}`}
            className="grid grid-cols-[80px_1fr_130px_90px_80px_100px] gap-4 p-4 items-center border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
          >
            <div className="w-16 h-16 bg-pearl overflow-hidden">
              {product.images[0] ? (
                <img
                  src={getImageUrl(product.images[0])}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-silver/30 text-xs">
                  HYS
                </div>
              )}
            </div>
            <div>
              <p className="font-medium text-obsidian">{product.name}</p>
              <p className="text-sm text-silver truncate max-w-xs">
                {product.description}
              </p>
            </div>
            <span className="text-sm text-ash capitalize">
              {product.category.replace("-", " ")}
            </span>
            <span>
              <span
                className={`text-xs px-2 py-0.5 border rounded-full capitalize ${
                  STATUS_STYLES[product.status] ?? STATUS_STYLES.draft
                }`}
              >
                {product.status}
              </span>
            </span>
            <span className="text-sm">
              {product.is_featured ? (
                <span className="text-gold">★</span>
              ) : (
                <span className="text-silver">—</span>
              )}
            </span>
            <span className="text-sm text-silver">
              {formatDate(product.created_at)}
            </span>
          </Link>
        ))}

        {products.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-silver mb-4">No products yet</p>
            <Link href="/admin/products/new">
              <Button size="sm" variant="outline">
                Add Your First Product
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
