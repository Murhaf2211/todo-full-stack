# Todo Full Stack

[English](README.md) | [Deutsch](README.de.md) | [العربية](README.ar.md)

تطبيق مهام صغير Full Stack بُني كمشروع تعلّم في 2024.
يجمع بين واجهة REST بلغة Java وإطار Spring Boot وواجهة أمامية
بـ React وTypeScript. الواجهة متوفرة بالإنجليزية (الافتراضية)
والألمانية والعربية (مع اتجاه من اليمين لليسار) عبر مبدّل EN / DE / AR
في شريط التنقل.

## الميزات

- إنشاء المهام وتعديلها وحذفها
- حالة المهمة: `OPEN`، `IN_PROGRESS`، `DONE`
- واجهة REST على المسار `/api/todo`
- واجهة بثلاث لغات (EN / DE / AR) ويُحفظ اختيار اللغة في المتصفح
- رسالة واضحة عندما لا يكون الباك إند متاحًا

## التقنيات

- **الباك إند:** Java 21 وSpring Boot 3.3.4 (Spring Web) وMaven
- **الفرونت إند:** React 18 وTypeScript وVite وReact Bootstrap وAxios

## حالة المشروع بصدق

هذا مشروع تعلّم وليس تطبيقًا إنتاجيًا:

- تُحفظ المهام **في الذاكرة** في الباك إند وتضيع عند إعادة التشغيل.
  مكتبة MongoDB موجودة في `pom.xml` لكنها غير مستخدمة بعد؛
  ربط قاعدة بيانات حقيقية هو الخطوة التالية الطبيعية.
- لا يوجد تسجيل دخول ولا إدارة مستخدمين.
- لا يوجد ديمو حي بعد.

## التشغيل محليًا

تحتاج JDK 21 وMaven وNode.js.

الباك إند (المنفذ 8080):

```bash
cd backend
mvn spring-boot:run
```

الفرونت إند (خادم Vite للتطوير، يمرّر `/api` إلى `localhost:8080`):

```bash
cd frontend
npm install
npm run dev
```

## الاختبارات

```bash
cd backend
mvn test
```

## واجهة API

| الطريقة | المسار           | الوصف                          |
| ------- | ---------------- | ------------------------------ |
| GET     | `/api/todo`      | عرض كل المهام                  |
| POST    | `/api/todo`      | إنشاء مهمة                     |
| GET     | `/api/todo/{id}` | جلب مهمة واحدة (404 إن لم توجد) |
| PUT     | `/api/todo/{id}` | تحديث مهمة                     |
| DELETE  | `/api/todo/{id}` | حذف مهمة                       |

## المؤلف

مرهف أورفالي — Fachinformatiker für Anwendungsentwicklung (IHK).
مشاريع أخرى: https://github.com/Murhaf2211
