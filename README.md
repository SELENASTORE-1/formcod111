# COD Form Application

تطبيق نموذج طلب احترافي متعدد اللغات مع دعم Shopify و Google Sheets. تم تحديثه للنشر على Vercel.

## المميزات

- **نموذج طلب احترافي** مع حقول الاسم، الهاتف، العنوان، المدينة، الدولة
- **اختيار المنتج** مع عرض الصورة والسعر
- **تحديد كمية الطلب**
- **إضافة ملاحظات** اختيارية
- **دعم Shopify** عبر Webhook
- **اتصال بـ Google Sheets** لتخزين الطلبات
- **تعدد اللغات**: العربية، الإنجليزية، الفرنسية

## متطلبات التشغيل

- Node.js (الإصدار 14 أو أحدث)
- npm أو yarn

## طريقة التثبيت

1. قم بتنزيل أو استنساخ المشروع
2. قم بتثبيت الاعتمادات:

```bash
npm install
# أو
yarn install
```

3. قم بتعديل ملف `.env` وإضافة روابط Shopify Webhook و Google Sheets:

```
VITE_SHOPIFY_WEBHOOK_URL=your_shopify_webhook_url_here
VITE_GOOGLE_SHEETS_URL=your_google_sheets_web_app_url_here
VITE_DEFAULT_LANGUAGE=ar
```

4. قم بتشغيل التطبيق في وضع التطوير:

```bash
npm run dev
# أو
yarn dev
```

5. افتح المتصفح على العنوان: `http://localhost:5173`

## بناء التطبيق للإنتاج

```bash
npm run build
# أو
yarn build
```

ستجد ملفات البناء في مجلد `dist`.

## إعداد Google Sheets

1. قم بإنشاء جدول بيانات Google Sheets جديد
2. انتقل إلى Extensions > Apps Script
3. أضف الكود التالي:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  // Add timestamp
  const timestamp = new Date();
  
  // Add row with order data
  sheet.appendRow([
    timestamp,
    data.name,
    data.phone,
    data.address,
    data.city,
    data.country,
    data.productId,
    data.quantity,
    data.notes || ''
  ]);
  
  // Return success response
  return ContentService.createTextOutput(JSON.stringify({
    'success': true,
    'message': 'Order added to Google Sheets',
    'id': Math.random().toString(36).substring(2, 15)
  })).setMimeType(ContentService.MimeType.JSON);
}
```

4. انشر التطبيق كـ Web App وانسخ عنوان URL
5. أضف عنوان URL إلى ملف `.env` كقيمة لـ `VITE_GOOGLE_SHEETS_URL`

## إعداد Shopify Webhook

1. قم بإنشاء Webhook في متجر Shopify الخاص بك
2. أضف عنوان URL للـ Webhook إلى ملف `.env` كقيمة لـ `VITE_SHOPIFY_WEBHOOK_URL`

## تخصيص التطبيق

- يمكنك تعديل المنتجات في ملف `src/data.ts`
- يمكنك تعديل الترجمات في مجلد `src/locales`
- يمكنك تعديل الألوان والأنماط في ملف `tailwind.config.js`

## نشر المشروع على Vercel

1. قم بإنشاء حساب على [Vercel](https://vercel.com) إذا لم يكن لديك حساب بالفعل

2. قم بتثبيت Vercel CLI (اختياري):

```bash
npm install -g vercel
```

3. قم بتسجيل الدخول إلى Vercel من خلال CLI:

```bash
vercel login
```

4. لنشر المشروع، قم بتنفيذ الأمر التالي في مجلد المشروع:

```bash
vercel
```

5. بدلاً من ذلك، يمكنك نشر المشروع مباشرة من GitHub:
   - قم برفع المشروع إلى مستودع GitHub
   - قم بتسجيل الدخول إلى [Vercel](https://vercel.com)
   - انقر على "New Project" واختر المستودع
   - اتبع التعليمات لإكمال عملية النشر

6. إعداد متغيرات البيئة في Vercel:
   - انتقل إلى إعدادات المشروع في Vercel
   - انتقل إلى قسم "Environment Variables"
   - أضف المتغيرات التالية:
     - `VITE_SHOPIFY_WEBHOOK_URL`
     - `VITE_GOOGLE_SHEETS_URL`
     - `VITE_DEFAULT_LANGUAGE`

7. بعد الانتهاء من النشر، سيكون التطبيق متاحًا على عنوان URL الذي يوفره Vercel

## الترخيص

MIT