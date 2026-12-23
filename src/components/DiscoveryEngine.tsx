'use client';

import { useState } from 'react';

const translations = {
  EN: { title: "Learning Path Discovery", btn: "Discover Path", loading: "Loading...", path: "Path" },
  FR: { title: "Découverte de parcours", btn: "Découvrir", loading: "Chargement...", path: "Parcours" },
  AR: { title: "استكشاف مسارات التعلم", btn: "استكشف المسار", loading: "جارٍ التحميل...", path: "المسار" }
};

export default function DiscoveryEngine() {
  const [lang, setLang] = useState<'EN' | 'FR' | 'AR'>('EN');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const t = translations[lang];

  const fetchPath = async (certId: string) => {
    setLoading(true);
    const response = await fetch(`/api/discovery?id=${certId}`);
    const result = await response.json();
    setData(result);
    setLoading(false);
  };

  return (
    <div className={`p-6 max-w-2xl mx-auto ${lang === 'AR' ? 'rtl' : 'ltr'}`} dir={lang === 'AR' ? 'rtl' : 'ltr'}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-900">{t.title}</h2>
        <div className="flex gap-2">
          {(['EN', 'FR', 'AR'] as const).map(l => (
            <button key={l} onClick={() => setLang(l)} className={`px-2 py-1 text-xs rounded ${lang === l ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <button onClick={() => fetchPath('english-cert-a1')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors shadow-lg">
        {t.btn}
      </button>

      {loading && <p className="mt-4 text-slate-600">{t.loading}</p>}
      {data && (
        <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-sm">
          <h3 className="font-semibold text-indigo-800 mb-2">{t.path}</h3>
          <pre className="text-sm text-slate-700 overflow-x-auto">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
