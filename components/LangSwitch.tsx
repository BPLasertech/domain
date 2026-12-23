"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/content";

export default function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const other = lang === "de" ? "en" : "de";
  const href = usePathname().replace(`/${lang}/`, `/${other}/`);
  return <a className="lang" href={href} hrefLang={other} lang={other}>{label}</a>;
}
