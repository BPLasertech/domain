import type { Metadata } from "next";
import { company, content, legalPages, type Lang, type LegalPage } from "@/lib/content";

type Props = { params: Promise<{ lang: string; legal: string }> };

export const generateStaticParams = () => legalPages.map((legal) => ({ legal }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, legal } = await params;
  return {
    title: `${content[lang as Lang].legal[legal as LegalPage].title} – ${company.name}`,
    alternates: { canonical: `/${lang}/${legal}/`, languages: { de: `/de/${legal}/`, en: `/en/${legal}/` } },
  };
}

export default async function Legal({ params }: Props) {
  const { lang, legal } = await params;
  const { title, sections } = content[lang as Lang].legal[legal as LegalPage];

  return (
    <article className="wrap legal">
      <h1>{title}</h1>
      {sections.map(({ heading, lines }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {lines.map((line) => <p key={line}>{line}</p>)}
        </section>
      ))}
    </article>
  );
}
