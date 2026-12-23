"use client";

import { useEffect, useState } from "react";
import type { Track } from "../data/tracks";

export default function TrackWorkspace({ track }: { track: Track }) {
  const storageKey = `masar_progress_${track.slug}`;
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setCompleted(JSON.parse(saved));
    } catch {}
  }, [storageKey]);

  const toggleStep = (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];
    setCompleted(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  const percent = Math.round((completed.length / track.steps.length) * 100);

  return (
    <div>
      <div className="progress-box">
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>تقدمك في المسار</span>
          <span>{completed.length} / {track.steps.length} خطوات ({percent}%)</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {track.steps.map((step, index) => {
        const isDone = completed.includes(step.id);
        return (
          <div key={step.id} className={`step-card ${isDone ? "done" : ""}`}>
            <div className="step-top">
              <div>
                <span className="badge">الخطوة {index + 1}</span>
                <h3 style={{ fontSize: "1.2rem", color: "var(--navy)" }}>{step.titleAr}</h3>
                <div className="ltr" style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  {step.titleEn} — {step.provider}
                </div>
              </div>
              <label className="step-check">
                <input type="checkbox" checked={isDone} onChange={() => toggleStep(step.id)} />
                <span>{isDone ? "مكتملة" : "تحديد كمكتملة"}</span>
              </label>
            </div>

            <div className="info-pills">
              <span className="pill">المدة: {step.duration}</span>
              <span className="pill">لغة الدورة: {step.courseLang}</span>
              <span className="pill">{step.costDetailAr}</span>
            </div>

            <p style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>
              <strong>حالة الشهادة:</strong> {step.certificateNoteAr}
            </p>

            <div className="tip-box">
              <strong>نصيحة المسار:</strong> {step.actionTipAr}
            </div>

            <a href={step.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              الانتقال إلى المنصة الرسمية ↗
            </a>
          </div>
        );
      })}

      <div className="section">
        <div className="section-header">
          <h2>جسر المصطلحات (English – العربية – Français)</h2>
          <p>أهم المصطلحات التي ستواجهك أثناء دراسة هذا المسار بالإنجليزية.</p>
        </div>
        <table className="glossary-table">
          <thead>
            <tr>
              <th>المصطلح بالإنجليزية</th>
              <th>المعنى بالعربية</th>
              <th>المقابل بالفرنسية</th>
            </tr>
          </thead>
          <tbody>
            {track.glossary.map((term) => (
              <tr key={term.en}>
                <td className="ltr"><strong>{term.en}</strong></td>
                <td>{term.ar}</td>
                <td className="ltr">{term.fr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
