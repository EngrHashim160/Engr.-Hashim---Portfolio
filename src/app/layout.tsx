import "@/once-ui/styles/index.scss";
import "@/once-ui/tokens/index.scss";
import "./portfolio-shell.scss";

import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Image from "next/image";
import { baseURL, style } from "@/app/resources";
import { about, person, social } from "@/app/resources/content";
import { ServicesMenu } from "@/components/ServicesMenu";
import { PortfolioContent } from "@/components/PortfolioContent";
import { ToastProvider } from "@/once-ui/components";

export const metadata: Metadata = {
  metadataBase: new URL(`${baseURL.startsWith("localhost:") ? "http" : "https"}://${baseURL}`),
  title: `${person.name} | ${person.role}`,
  description: "AI agents, voice assistants, and workflow automation by Muhammad Hashim.",
  icons: { icon: "/images/hashim-monogram.png" },
};

const primary = localFont({
  src: "../../public/fonts/Inter.ttf",
  variable: "--font-portfolio-heading",
  weight: "700",
  display: "swap",
});

const navigation = [
  { path: "/work", label: "Work" },
  { path: "/#reviews", label: "Highlights" },
  { path: "/#process", label: "Process" },
  { path: "/about", label: "About" },
];

function Wordmark() {
  return (
    <Link href="/" className="portfolio-wordmark">
      <Image src={person.avatar} alt="" width={34} height={34} />
      {person.name}
    </Link>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-neutral={style.neutral}
      data-brand="emerald"
      data-accent="moss"
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-theme="light"
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
      className={`${primary.variable} portfolio-shell`}
    >
      <body className="portfolio-body">
        <ToastProvider>
          <a href="#main-content" className="portfolio-skip">Skip to content</a>
          <header className="portfolio-header">
            <div className="portfolio-frame">
              <Wordmark />
              <nav aria-label="Main navigation">
                <ServicesMenu />
                {navigation.map(({ path, label }) => <Link key={path} href={path}>{label}</Link>)}
              </nav>
              <a className="portfolio-header-cta" href={about.calendar.link || person.emailLink}>{about.calendar.link ? "Book a 15-minute automation call" : "Contact me"}</a>
            </div>
          </header>

          <PortfolioContent>{children}</PortfolioContent>

          <footer className="portfolio-footer">
            <div className="portfolio-frame">
              <div><Wordmark /><p>{person.role}</p></div>
              <nav aria-label="More about Hashim">
                <Link href="/about">About</Link>
                <Link href="/work">All work</Link>
                <Link href="/blog">Writing</Link>
                <Link href="/gallery">Gallery</Link>
                {social.filter(({ name }) => name === "GitHub" || name === "LinkedIn").map(({ name, link }) =>
                  <a key={name} href={link}>{name}</a>
                )}
              </nav>
            </div>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}
