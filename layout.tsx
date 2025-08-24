import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bad Store (COD)",
  description: "Minimal e-commerce skeleton with Cash on Delivery",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen">
        <header className="border-b bg-white">
          <div className="container py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-bold">🛍️ Bad Store</a>
            <nav className="flex gap-3">
              <a className="btn" href="/">المنتجات</a>
              <a className="btn btn-primary" href="/checkout">إتمام الطلب</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t bg-white mt-10">
          <div className="container py-6 text-sm text-gray-500">
            نسخة تجريبية فقط — الدفع عند الاستلام
          </div>
        </footer>
      </body>
    </html>
  );
}
