import Link from "next/link";

const contacts = [
  { label: "+201558483824", href: "tel:+201558483824" },
  { label: "mahmoudatiaahmedd@gmail.com", href: "mailto:mahmoudatiaahmedd@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mahmoudatiaahmedd" },
  { label: "GitHub", href: "https://github.com/mahmoudatia" },
  { label: "Kaggle", href: "https://kaggle.com/mahmoudatiaahmed" },
];

const highlights = ["ZAWOLF.AI", "Freelance Yard / DEPI", "ITI", "DEPI", "NTI", "IEEE MET SB: Head of PR"];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-slate-900 p-8 text-white">
        <h1 className="text-4xl font-bold">محمود عطية</h1>
        <p className="mt-1 text-slate-300"><bdi>Mahmoud Atia Ahmed</bdi></p>
        <p className="mt-4 text-2xl font-semibold text-indigo-300"><bdi>AI Engineer</bdi></p>
        <p className="mt-1 text-slate-300">القاهرة، مصر</p>
        <p className="mt-5 leading-8 text-slate-200">
          مهندس ذكاء اصطناعي وطالب علوم حاسب، لدي خبرة عملية في{" "}
          <bdi>Generative AI</bdi> و<bdi>LLMs</bdi> و<bdi>RAG</bdi> من خلال{" "}
          <bdi>ITI</bdi> و<bdi>NTI</bdi> و<bdi>ZAWOLF.AI</bdi>، وفي هندسة{" "}
          <bdi>Backend / Full-Stack (.NET)</bdi> والإرشاد التقني.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {contacts.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                target={c.href.startsWith("https") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block rounded-lg border border-slate-600 px-3 py-2 hover:border-indigo-400 hover:bg-slate-800"
              >
                <bdi dir="ltr">{c.label}</bdi>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold">أبرز المحطات</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => (
            <li key={item} className="rounded-xl border border-slate-200 bg-white p-4 font-semibold hover:border-indigo-500">
              <bdi>{item}</bdi>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex gap-3 print:hidden">
        <Link href="/skills" className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          عرض المهارات
        </Link>
        <Link href="/education" className="rounded-lg border-2 border-indigo-600 px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
          عرض التعليم
        </Link>
      </div>
    </div>
  );
}
