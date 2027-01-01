---
titel: "صلاحيات Supabase"
unter: "الطبقتان اللتان لا يشرحهما أحد."
suche: "خطأ «permission denied» في Supabase؟ غالباً ما ينقص أمر GRANT. كيف يعمل RLS مع GRANT، وما الأدوار الثلاثة التي يجب فحصها."
datum: 2026-06-02
minuten: 2
---

أمضيتُ ساعات في تتبع خطأ واحد: `permission denied for table thoughts`. الرسالة كانت واضحة. السبب لم يكن كذلك.

المشكلة: لا تملك Supabase طبقة صلاحيات واحدة، بل **طبقتين** مستقلتين — وكلتاهما يجب أن تكونا صحيحتين.

## الطبقة الأولى: أمان مستوى الصف (RLS)

RLS هو ما يتحدث عنه الجميع. تُفعِّله على جدول وتُعرِّف سياسات — من يستطيع قراءة أو كتابة أيّ صفوف. هذه هي الطبقة المرئية والموثقة.

```
CREATE POLICY "thoughts_public_read"
  ON thoughts FOR SELECT
  TO anon, authenticated
  USING (status = 'published');
```

يبدو جيداً. لا يعمل رغم ذلك. لماذا؟

## الطبقة الثانية: صلاحيات مستوى الجدول (GRANTs)

لا أحد يتحدث عن هذا — لكن تحت RLS توجد طبقة ثانية: صلاحيات PostgreSQL الكلاسيكية. هي التي تحدد ما إذا كان دور ما يستطيع *رؤية* الجدول أصلاً. بدون GRANT لا تُجدي أفضل سياسة RLS نفعاً.

ما فاجأني: تملك Supabase **ثلاثة أدوار مختلفة**، كل منها يحتاج GRANTs منفصلة:

| الدور | الاستخدام | الصلاحية |
| --- | --- | --- |
| `anon` | المحفظة تقرأ المنشورات المنشورة | `SELECT` |
| `authenticated` | لوحة الإدارة تقرأ وتكتب | `SELECT, INSERT, UPDATE, DELETE` |
| `service_role` | سكريبت البناء يقرأ جميع المنشورات | `ALL` |

الخطأ الحاسم كان في `service_role`. السكريبت الذي يُولِّد منشورات مدونتي يستخدم مفتاح service role — ولم يكن يملك GRANT. لوحة الإدارة؟ عملت. المحفظة؟ عملت. لكن `node scripts/build-thoughts.mjs` فشل.

## الحل الكامل

```
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT                         ON thoughts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON thoughts TO authenticated;
GRANT ALL                            ON thoughts TO service_role;
```

مع إضافة سياسات RLS فوقها. دائماً كلاهما معاً.

## القاعدة

مع أي خطأ `permission denied` في Supabase: تحقق من GRANTs أولاً، ثم RLS. كلتا الطبقتين، جميع الأدوار. هذا غير مُوضَّح بوضوح كافٍ في التوثيق الرسمي — لذا أوضحته هنا.
