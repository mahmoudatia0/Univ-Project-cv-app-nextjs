# محمود عطية | AI Engineer CV (`cv-app-nextjs`)

مشروع **Task #17 — سيرتي الذاتية (CV)** مبني باستخدام **Next.js (App Router)** و**TypeScript** و**Tailwind CSS** بواجهة عربية متكاملة (**RTL**) وتصميم عصري متجاوب.

---

## المميزات الأساسية
- **دعم كامل للغة العربية (`RTL`):** باستخدام `lang="ar" dir="rtl"` مع وسم `<bdi>` لضبط المصطلحات والروابط الإنجليزية داخل النص العربي.
- **هيكل متعدد الصفحات (App Router):** شريط تنقل مشترك يربط بين جميع الصفحات بسهولة مع روابط عودة للصفحة الرئيسية.
- **تصميم حديث ومتجاوب:** بطاقات واضحة، تباين مريح للعين، ومناسب للعرض على الشاشات المختلفة وأخذ لقطات الشاشة (Screenshots).
- **أداء سريع:** مبني بأحدث إصدارات Next.js وTailwind CSS.

---

## هيكل المشروع
```text
cv-app/
├── .gitignore
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── src/
    └── app/
        ├── globals.css
        ├── layout.tsx          # الإعدادات العامة، الخطوط، وبيانات الـ Metadata
        ├── page.tsx            # الصفحة الرئيسية (Hero + نبذة + روابط التواصل + أبرز المحطات)
        ├── skills/
        │   └── page.tsx        # صفحة المهارات التقنية والشخصية واللغات
        └── education/
            └── page.tsx        # صفحة التعليم والخبرات والأنشطة الطلابية
```

---

## الصفحات والمسارات
| المسار | الصفحة | المحتوى |
| :--- | :--- | :--- |
| `/` | الرئيسية | الاسم، المسمى الوظيفي (AI Engineer)، النبذة، روابط التواصل (LinkedIn, GitHub, Kaggle)، أبرز المحطات، وأزرار التنقل. |
| `/skills` | المهارات | تصنيفات المهارات (AI & ML، هندسة البرمجيات، الأدوات، المهارات القيادية، واللغات). |
| `/education` | التعليم | المؤهل الجامعي (علوم الحاسب - معهد مصر العالي للهندسة والتكنولوجيا MET)، المواد الدراسية، وتسلسل الخبرات. |

---

## التقنيات المستخدمة
- **Next.js** (App Router)
- **React** & **TypeScript**
- **Tailwind CSS**

---

## طريقة التشغيل محليًا

### المتطلبات
- **Node.js** إصدار `20.9` أو أحدث.

### الخطوات
1. استنساخ المستودع (Clone) أو فك ضغط الملفات والدخول إلى مجلد المشروع:
   ```bash
   cd cv-app
   ```
2. تثبيت الحزم (Dependencies):
   ```bash
   npm install
   ```
3. تشغيل خادم التطوير (Development Server):
   ```bash
   npm run dev
   ```
4. افتح المتصفح على الرابط التالي:
   ```text
   http://localhost:3000
   ```

---

## التخصيص والتحديث
يمكنك تعديل البيانات بسهولة من خلال:
- **البيانات الشخصية والروابط:** في `src/app/page.tsx`.
- **المهارات والتصنيفات:** في مصفوفة التصنيفات داخل `src/app/skills/page.tsx`.
- **التعليم والخبرات:** في `src/app/education/page.tsx`.
- **عنوان الصفحة والوصف (SEO):** في `src/app/layout.tsx`.

---

## ملاحظات مهمة قبل النشر العام
- تم استبعاد مجلدي `node_modules/` و`.next/` عبر ملف `.gitignore` للحفاظ على نظافة وحجم المستودع.
- يُنصح بمراجعة بيانات التواصل (رقم الهاتف والبريد الإلكتروني) في `src/app/page.tsx` قبل مشاركة المستودع أو لقطات الشاشة بشكل عام.

---

## التواصل
- **الاسم:** محمود عطية أحمد (Mahmoud Atia Ahmed)
- **المسمى:** AI Engineer | Computer Science Student
- **LinkedIn:** [linkedin.com/in/mahmoudatiaahmedd](https://www.linkedin.com/in/mahmoudatiaahmedd)
- **GitHub:** [github.com/mahmoudatial](https://github.com/mahmoudatial)
- **Kaggle:** [kaggle.com/mahmoudatiaahmed](https://kaggle.com/mahmoudatiaahmed)
