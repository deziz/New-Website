import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "مسار | مركز التعلم والفرص العالمية باللغة العربية",
  description:
    "مسارات تعليمية موجهة تربط الشباب العربي والمغربي بأفضل الشهادات العالمية المجانية والفرص المهنية."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header className="nav">
          <div className="container nav-inner">
            <Link href="/" className="brand">
              <span className="brand-dot" />
              <span>مسار | Masar Hub</span>
            </Link>
            <nav className="nav-links">
              <Link href="/">المسارات</Link>
              <Link href="/methodology">منهجية التحقق</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <p><strong>مسار</strong> — مهارات عالمية، وصول محلي. منصة تعليمية مستقلة للتحقق من الشهادات والفرص المجانية.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
