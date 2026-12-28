import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "محمود عطية | AI Engineer CV",
  description: "السيرة الذاتية لمحمود عطية، AI Engineer",
};

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/skills", label: "المهارات" },
  { href: "/education", label: "التعليم" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-100 text-slate-900">
        <header className="border-b border-slate-200 bg-white print:hidden">
          <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 p-4">
            <span className="text-lg font-bold">محمود عطية</span>
            <div className="flex gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
