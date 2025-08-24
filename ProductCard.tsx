import Link from "next/link";

type Props = {
  id: string;
  title: string;
  price: number;
};

export default function ProductCard({ id, title, price }: Props) {
  return (
    <div className="card">
      <div className="aspect-square bg-gray-100 rounded-xl mb-3 flex items-center justify-center text-3xl">📦</div>
      <h3 className="font-semibold line-clamp-1">{title}</h3>
      <p className="mt-1 text-lg font-bold">{price} ر.س</p>
      <div className="mt-3 flex gap-2">
        <Link className="btn btn-primary w-full" href="/checkout">اشتري الآن (COD)</Link>
      </div>
    </div>
  );
}
