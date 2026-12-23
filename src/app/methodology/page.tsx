export default function MethodologyPage() {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: "780px" }}>
        <span className="badge">الشفافية والثقة</span>
        <h1 style={{ fontSize: "2rem", color: "var(--navy)", marginBottom: "16px" }}>
          كيف نتحقق من الدورات والشهادات في منصة مسار؟
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
          هدفنا حماية وقت المتعلم العربي والمغربي من الروابط المضللة أو الدورات التي تَعِد بشهادات مجانية ثم تطلب الدفع عند التخرج.
        </p>
        <div className="step-card">
          <h3 style={{ marginBottom: "8px" }}>1. التمييز الصريح بين المجاني والمدفوع</h3>
          <p>نوضح في كل خطوة ما إذا كانت الشهادة نفسها مجانية أم أن الدورة فقط مجانية، كما نميز بين شارة الإتمام والامتحان المهني المدفوع.</p>
        </div>
        <div className="step-card">
          <h3 style={{ marginBottom: "8px" }}>2. ذكر لغة الدورة الحقيقية</h3>
          <p>نحن لا ندّعي أن الدورات العالمية مترجمة إذا كانت بالإنجليزية؛ بل نذكر لغة الدورة بوضوح ونوفر لك قاموس المصطلحات لمساعدتك على إكمالها بثقة.</p>
        </div>
        <div className="step-card">
          <h3 style={{ marginBottom: "8px" }}>3. التحديث الدوري</h3>
          <p>تتغير سياسات المنصات التعليمية باستمرار، لذلك يحمل كل مسار تاريخ آخر تحقق فعلي من الرابط والتكلفة.</p>
        </div>
      </div>
    </div>
  );
}
