# حل مشاكل PowerShell عند استخدام Vercel CLI

## المشكلة

عند محاولة تثبيت أو استخدام Vercel CLI في PowerShell، قد تواجه خطأ `PSSecurityException` يشير إلى أن تنفيذ البرامج النصية معطل في النظام.

```
PSSecurityException: تنفيذ البرامج النصية معطل في هذا النظام.
```

## الحلول

### الحل 1: تغيير سياسة التنفيذ مؤقتًا للجلسة الحالية

افتح PowerShell كمسؤول وقم بتنفيذ الأمر التالي:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

هذا سيغير سياسة التنفيذ للجلسة الحالية فقط ولن يؤثر على الإعدادات العامة للنظام.

### الحل 2: تغيير سياسة التنفيذ للمستخدم الحالي

افتح PowerShell كمسؤول وقم بتنفيذ الأمر التالي:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

هذا سيسمح بتنفيذ البرامج النصية المحلية وتلك الموقعة رقميًا من مصادر بعيدة.

### الحل 3: استخدام موجه الأوامر (CMD) بدلاً من PowerShell

يمكنك استخدام موجه الأوامر التقليدي (CMD) بدلاً من PowerShell لتجنب مشاكل سياسة التنفيذ:

1. اضغط على `Win + R`
2. اكتب `cmd` واضغط Enter
3. انتقل إلى مجلد المشروع واستخدم أوامر Vercel

```cmd
cd path\to\your\project
npm install -g vercel
vercel login
vercel
```

### الحل 4: استخدام WSL (Windows Subsystem for Linux)

إذا كان لديك WSL مثبت، يمكنك استخدامه لتجنب مشاكل PowerShell:

1. افتح WSL Terminal
2. انتقل إلى مجلد المشروع
3. استخدم أوامر Vercel

```bash
cd /mnt/c/Users/username/path/to/project
npm install -g vercel
vercel login
vercel
```

## ملاحظات أمنية

- تغيير سياسة التنفيذ يقلل من مستوى الأمان في نظامك
- استخدم الخيار الأول (Scope Process) كلما أمكن لتقليل المخاطر
- بعد الانتهاء من استخدام Vercel CLI، يمكنك إعادة سياسة التنفيذ إلى وضعها الأصلي:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Restricted
```

## بدائل لاستخدام Vercel CLI

### النشر من GitHub

بدلاً من استخدام Vercel CLI، يمكنك نشر المشروع مباشرة من GitHub:

1. قم برفع المشروع إلى مستودع GitHub
2. قم بتسجيل الدخول إلى [Vercel](https://vercel.com)
3. انقر على "New Project" واختر المستودع
4. اتبع التعليمات لإكمال عملية النشر

### استخدام واجهة Vercel على الويب

يمكنك أيضًا استخدام واجهة Vercel على الويب لرفع المشروع مباشرة:

1. قم بضغط مجلد المشروع كملف ZIP
2. قم بتسجيل الدخول إلى [Vercel](https://vercel.com)
3. انقر على "New Project" ثم "Upload" واختر ملف ZIP
4. اتبع التعليمات لإكمال عملية النشر