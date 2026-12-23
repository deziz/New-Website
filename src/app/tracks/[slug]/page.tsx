import Link from "next/link";
import { notFound } from "next/navigation";
import { TRACKS } from "../../../data/tracks";
import TrackWorkspace from "../../../components/TrackWorkspace";

export function generateStaticParams() {
  return TRACKS.map((track) => ({ slug: track.slug }));
}

export default async function TrackPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = TRACKS.find((t) => t.slug === slug);
  if (!track) notFound();

  return (
    <div className="section">
      <div className="container">
        <Link href="/" style={{ color: "var(--teal-dark)", fontWeight: 600, fontSize: "0.95rem" }}>
          → العودة إلى جميع المسارات
        </Link>
        <div style={{ margin: "20px 0 28px" }}>
          <span className="badge">{track.badgeAr}</span>
          <h1 style={{ fontSize: "2rem", color: "var(--navy)", marginBottom: "10px" }}>{track.titleAr}</h1>
          <p style={{ color: "var(--text-muted)", maxWidth: "740px", marginBottom: "14px" }}>{track.subtitleAr}</p>
          <div className="info-pills">
            <span className="pill">المستوى: {track.levelAr}</span>
            <span className="pill">الوقت الإجمالي: {track.totalHours}</span>
            <span className="pill">آخر تحقق: {track.verifiedDate}</span>
          </div>
          <p style={{ marginTop: "10px", fontSize: "0.95rem" }}>
            <strong>المخرج المهني:</strong> {track.outcomeAr}
          </p>
        </div>
        <TrackWorkspace track={track} />
      </div>
    </div>
  );
}
