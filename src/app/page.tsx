import Link from "next/link";
import { TRACKS } from "../data/tracks";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero-tag">مهارات عالمية، فرص للجميع</span>
          <h1>تعلّم من أكبر المؤسسات العالمية بالإنجليزية، مع توجيه كامل بالعربية.</h1>
          <p>
            بدلاً من تشتيت وقتك بين مئات الروابط، نرتب لك مسارات تعلم مجانية وموثقة من Google وCisco وAnthropic والأمم المتحدة، مع قاموس للمصطلحات وخطوات عملية لسوق العمل.
          </p>
          <div className="hero-stats">
            <span><strong>100%</strong> مسارات متحقق من مجانيتها</span>
            <span><strong>3 لغات</strong> جسر مصطلحات (عربي / إنجليزي / فرنسي)</span>
            <span><strong>0 درهم</strong> تكلفة البدء</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>اختر مسارك التعليمي</h2>
            <p>كل مسار يتضمن خطوات مرتبة، توضيحاً حقيقياً لقيمة الشهادة، وتتبعاً لتقدمك.</p>
          </div>

          <div className="grid">
            {TRACKS.map((track) => (
              <article key={track.slug} className="card">
                <div>
                  <span className="badge">{track.badgeAr}</span>
                  <h3>{track.titleAr}</h3>
                  <p>{track.subtitleAr}</p>
                </div>
                <div>
                  <div className="meta-row">
                    <span>المستوى: {track.levelAr}</span>
                    <span>المدة: {track.totalHours}</span>
                    <span>{track.steps.length} خطوات</span>
                  </div>
                  <Link href={`/tracks/${track.slug}`} className="btn" style={{ width: "100%" }}>
                    ابدأ المسار ←
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
