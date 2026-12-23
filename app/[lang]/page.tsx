import type { Metadata } from "next";
import LaserHead from "@/components/LaserHead";
import { company, content, type Lang } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const { hero, description } = content[lang];
  return {
    title: `${company.name} – ${hero.lines.join(", ")}`,
    description,
    alternates: { canonical: `/${lang}/`, languages: { de: "/de/", en: "/en/", "x-default": "/" } },
  };
}

export default async function Home({ params }: Props) {
  const { hero, services, about, contact } = content[(await params).lang as Lang];

  return (
    <>
      <section className="hero metal">
        <div className="hero-art"><LaserHead /></div>
        <div className="wrap">
          <h1>
            {hero.lines.map((line) => <span key={line}>{line} </span>)}
          </h1>
          <p>{hero.text}</p>
          <a className="button" href="#kontakt">{hero.cta}</a>
        </div>
      </section>

      <section id="leistungen" className="wrap services">
        <h2>{services.title}</h2>
        <ul>
          {services.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="ueber-uns" className="about metal">
        <div className="wrap">
          <h2>{about.title}</h2>
          <p>{about.text}</p>
        </div>
      </section>

      <section id="kontakt" className="contact">
        <div className="wrap">
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
          <dl>
            <div><dt>{contact.phone}</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
            <div><dt>{contact.email}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt>{contact.address}</dt><dd>{company.street}<br />{company.city}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
