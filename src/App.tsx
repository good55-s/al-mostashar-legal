import React, { useState } from 'react';
import './index.css';

export default function App() {
  const [dark, setDark] = useState(true);
  return (
    <div className={dark ? 'dark app-royal-canvas min-h-screen text-slate-100' : 'min-h-screen bg-[#f8f7f4] text-slate-900'} dir="rtl">
      <header className="glass-panel mx-auto mt-6 max-w-5xl px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="font-cairo text-2xl font-bold text-amber-500">المستشار</h1>
          <p className="text-sm opacity-80">الصرح القانوني المصري الشامل</p>
        </div>
        <button type="button" onClick={() => setDark((v) => !v)} className="rounded-xl border border-amber-600/40 px-4 py-2 text-sm">
          {dark ? 'وضع نهاري' : 'وضع ليلي'}
        </button>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
        <section className="glass-panel p-6">
          <h2 className="font-cairo text-xl font-semibold text-amber-400 mb-2">المنصة على Vercel</h2>
          <p className="leading-8 opacity-90">يتم استكمال رفع التبويبات القانونية ولوحة المالك على نفس الرابط.</p>
        </section>
      </main>
    </div>
  );
}
