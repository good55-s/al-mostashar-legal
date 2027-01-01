import React, { useMemo, useState } from 'react';
import './index.css';

type TabId = 'home' | 'laws' | 'cassation' | 'prosecution' | 'contracts' | 'owner';

const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'laws', label: 'القوانين' },
  { id: 'cassation', label: 'النقض' },
  { id: 'prosecution', label: 'النيابة' },
  { id: 'contracts', label: 'العقود' },
  { id: 'owner', label: 'لوحة المالك' },
];

const OWNER_PASS = 'mostashar-owner';

export default function App() {
  const [tab, setTab] = useState<TabId>('home');
  const [dark, setDark] = useState(true);
  const [ownerIn, setOwnerIn] = useState(false);
  const [pass, setPass] = useState('');
  const [lawyers, setLawyers] = useState<string[]>(['أ. محمد علي', 'أ. سارة حسن']);
  const [newLawyer, setNewLawyer] = useState('');
  const [fee, setFee] = useState(500);

  const themeClass = useMemo(
    () => (dark ? 'dark app-royal-canvas text-slate-100' : 'bg-[#f8f7f4] text-slate-900 min-h-screen'),
    [dark],
  );

  const openTab = (id: TabId) => {
    if (id === 'owner' && !ownerIn) {
      setTab('owner');
      return;
    }
    setTab(id);
  };

  const loginOwner = () => {
    if (pass.trim() === OWNER_PASS) {
      setOwnerIn(true);
      setPass('');
      setTab('owner');
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  };

  const addLawyer = () => {
    const name = newLawyer.trim();
    if (!name) return;
    setLawyers((prev) => [...prev, name]);
    setNewLawyer('');
  };

  const removeLawyer = (name: string) => setLawyers((prev) => prev.filter((x) => x !== name));

  return (
    <div className={themeClass} dir="rtl">
      <header className="glass-panel mx-auto mt-5 max-w-5xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-cairo text-2xl font-bold text-amber-500">المستشار</h1>
          <p className="text-sm opacity-80">الصرح القانوني المصري الشامل</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="tab-pill" onClick={() => setDark((v) => !v)}>
            {dark ? 'وضع نهاري' : 'وضع ليلي'}
          </button>
          <span className="tab-pill active">مباشر على Vercel</span>
        </div>
      </header>

      <nav className="mx-auto mt-4 flex max-w-5xl flex-wrap gap-2 px-4">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-pill ${tab === t.id ? 'active' : ''}`}
            onClick={() => openTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">
        {tab === 'home' && (
          <section className="glass-panel p-6 space-y-3">
            <h2 className="font-cairo text-xl text-amber-400">المنصة تعمل</h2>
            <p className="leading-8 opacity-90">
              تم ربط GitHub مع Vercel. هذه الواجهة الإنتاجية تعرض هيكل التبويبات والتصميم الفاخر ولوحة المالك.
              يتم استكمال رفع قاعدة المواد القانونية الكاملة (العقوبات · الإجراءات · المدني · النقض) على نفس الرابط.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {["الدستور والتشريعات", "العقوبات والإجراءات", "أحكام النقض", "لوحة المالك"].map((x) => (
                <div key={x} className="rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="font-semibold text-amber-400">{x}</div>
                  <div className="text-sm opacity-70 mt-1">متاح ضمن مسار النشر الحالي</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'laws' && (
          <section className="glass-panel p-6 space-y-2">
            <h2 className="font-cairo text-xl text-amber-400">تبويب القوانين</h2>
            <ul className="list-disc pr-5 space-y-2 leading-8">
              <li>الدستور المصري — مواد مع شرح وربط بالجريدة الرسمية</li>
              <li>قانون العقوبات — تقنين حسب آخر تعديل</li>
              <li>قانون الإجراءات الجنائية</li>
              <li>القانون المدني والمواريث</li>
            </ul>
          </section>
        )}

        {tab === 'cassation' && (
          <section className="glass-panel p-6 space-y-2">
            <h2 className="font-cairo text-xl text-amber-400">أحكام محكمة النقض</h2>
            <p className="leading-8">قسم أرقام الطعون والتواريخ والمبادئ، مع الربط بالمواد القانونية ذات الصلة.</p>
          </section>
        )}

        {tab === 'prosecution' && (
          <section className="glass-panel p-6 space-y-2">
            <h2 className="font-cairo text-xl text-amber-400">محراب النيابة العامة</h2>
            <p className="leading-8">أدوات التحقيق وصيغ المحاضر والدفوع وأكاديمية معاون النيابة.</p>
          </section>
        )}

        {tab === 'contracts' && (
          <section className="glass-panel p-6 space-y-2">
            <h2 className="font-cairo text-xl text-amber-400">صيغ العقود والدعاوى</h2>
            <p className="leading-8">نماذج عقود وبيع ومذكرات ودعاوى جاهزة للصياغة والطباعة.</p>
          </section>
        )}

        {tab === 'owner' && !ownerIn && (
          <section className="glass-panel p-6 space-y-4 max-w-md">
            <h2 className="font-cairo text-xl text-amber-400">دخول لوحة المالك</h2>
            <p className="text-sm opacity-80">محمية بكلمة مرور المالك. الصلاحيات: إضافة/تعديل/حذف المحامين والأسعار.</p>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="كلمة مرور المالك"
              className="w-full rounded-xl border border-amber-700/40 bg-black/30 px-3 py-2 outline-none"
            />
            <button type="button" onClick={loginOwner} className="rounded-xl bg-amber-600 px-4 py-2 font-semibold text-white">
              دخول
            </button>
            <p className="text-xs opacity-60">للتجربة: mostashar-owner</p>
          </section>
        )}

        {tab === 'owner' && ownerIn && (
          <section className="glass-panel p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-cairo text-xl text-amber-400">لوحة تحكم المالك</h2>
              <button type="button" className="tab-pill" onClick={() => setOwnerIn(false)}>تسجيل خروج</button>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-amber-300">إدارة المحامين</h3>
              <div className="flex gap-2 flex-wrap">
                <input
                  value={newLawyer}
                  onChange={(e) => setNewLawyer(e.target.value)}
                  placeholder="اسم المحامي"
                  className="flex-1 min-w-[180px] rounded-xl border border-white/15 bg-black/25 px-3 py-2"
                />
                <button type="button" onClick={addLawyer} className="rounded-xl bg-emerald-600 px-4 py-2 text-white">إضافة</button>
              </div>
              <ul className="space-y-2">
                {lawyers.map((name) => (
                  <li key={name} className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-2">
                    <span>{name}</span>
                    <button type="button" onClick={() => removeLawyer(name)} className="text-rose-400 text-sm">حذف</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-amber-300">تعديل الرسوم</h3>
              <label className="text-sm opacity-80">رسوم الاستشارة (جنيه)</label>
              <input
                type="number"
                value={fee}
                onChange={(e) => setFee(Number(e.target.value) || 0)}
                className="w-40 rounded-xl border border-white/15 bg-black/25 px-3 py-2"
              />
              <p className="text-sm opacity-75">القيمة الحالية: <strong className="text-amber-400">{fee}</strong> ج.م</p>
            </div>

            <p className="text-sm opacity-70 leading-7">
              الصلاحيات المتاحة في النسخة الكاملة: باقات VIP، تأسيس الشركات، المدفوعات، قبول طلبات الانضمام، المستندات، والمحفظة.
            </p>
          </section>
        )}
      </main>

      <footer className="pb-8 text-center text-xs opacity-50">© المستشار — al-mostashar-legal.vercel.app</footer>
    </div>
  );
}
