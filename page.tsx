import ProductCard from "@/components/ProductCard";

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/products`, { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.products as { id: string; title: string; price: number }[];
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">المنتجات</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {products.map(p => (
          <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} />
        ))}
      </div>
      {products.length === 0 && (
        <div className="card mt-6">لا توجد منتجات بعد. شغّل أمر <code>npm run db:seed</code> لإضافة بيانات تجريبية.</div>
      )}
    </div>
  );
}
