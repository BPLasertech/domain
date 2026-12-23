import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import LangSwitch from "@/components/LangSwitch";
import Logo from "@/components/Logo";
import { company, content, langs, type Lang } from "@/lib/content";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font" });

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export const metadata: Metadata = { metadataBase: new URL("https://bplasertech.com") };
export const viewport: Viewport = { themeColor: "#111214" };

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export default async function Layout({ children, params }: Props) {
  const lang = (await params).lang as Lang;
  const { nav, skip, legal } = content[lang];

  return (
    <html lang={lang} className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">{skip}</a>
        <header className="site-header">
          <div className="wrap">
            <Link href={`/${lang}/`} className="logo-link"><Logo /></Link>
            <nav aria-label={nav.label}>
              <Link href={`/${lang}/#leistungen`}>{nav.services}</Link>
              <Link href={`/${lang}/#ueber-uns`}>{nav.about}</Link>
              <Link href={`/${lang}/#kontakt`}>{nav.contact}</Link>
              <LangSwitch lang={lang} label={nav.language} />
            </nav>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <span>© {company.name}</span>
            <Link href={`/${lang}/impressum/`}>{legal.impressum.title}</Link>
            <Link href={`/${lang}/datenschutz/`}>{legal.datenschutz.title}</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
