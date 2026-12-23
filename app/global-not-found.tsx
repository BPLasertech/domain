/* eslint-disable @next/next/no-html-link-for-pages -- the pages use a different root layout, so links must load them fully */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "404 – BP LaserTech" };

export default function NotFound() {
  return (
    <html lang="de">
      <body>
        <main className="wrap legal">
          <h1>Seite nicht gefunden</h1>
          <p><a href="/de/">Zur Startseite</a></p>
          <section lang="en">
            <h2>Page not found</h2>
            <p><a href="/en/">Go to the home page</a></p>
          </section>
        </main>
      </body>
    </html>
  );
}
