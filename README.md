# Bad Store (COD) — Next.js + Prisma + Tailwind

متجر إلكتروني تجريبي جاهز للدفع عند الاستلام (Cash on Delivery).

## المتطلبات
- Node.js 18+
- لا حاجة لأي مفاتيح بيئة — قاعدة البيانات SQLite محلية

## خطوات التشغيل محليًا
```bash
npm install
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```
افتح: http://localhost:3000

## النشر على Vercel
1. ارفع المجلد إلى GitHub.
2. اربط المستودع مع Vercel.
3. في **Build Command** استخدم: `npm run vercel-build`
4. لا حاجة لبيئة خاصة — يستخدم SQLite مضمّنة.
5. يُستحسن تفعيل **Node 18**.

## ملاحظات
- المنتجات تظهر من API: `/api/products` (بعد Seed).
- إنشاء الطلب (COD) عبر API: `/api/orders`.
- يمكنك تعديل المنتجات من `prisma/seed.ts` ثم إعادة تشغيل seed.
