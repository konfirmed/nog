import { siteUrl, mounted } from '@/lib/site-url';
import { ThemeSwitcher } from "@/components/theme-switcher";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { OrganizationJsonLd } from "@/components/json-ld";
import { WebMCPTools } from "@/components/webmcp-tools";
import { I18nProvider } from "@/components/i18n-provider";
import { NavLinks } from "@/components/nav-links";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Logo } from "@/components/logo";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import "./globals.css";

const defaultUrl = siteUrl;

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: mounted ? "Names of God | Dabanna" : "NAMES of G_D Across Cultures",
  description: "A collection of names of G_D across different cultures and languages.",
  openGraph: {
    title: "NAMES of G_D Across Cultures",
    description: "A collection of names of G_D across different cultures and languages.",
    url: defaultUrl,
    siteName: "NAMES of G_D Across Cultures",
    locale: "en_US",
    type: "website",
    images: [{ url: `${siteUrl}/social-card.png`, width: 1200, height: 630, alt: "NAMES of G_D Across Cultures" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${siteUrl}/social-card.png`],
    title: "NAMES of G_D Across Cultures",
    description: "A collection of names of G_D across different cultures and languages.",
  },
  appleWebApp: {
    capable: true,
    title: "Names of G_D",
    statusBarStyle: "black-translucent",
  },
  robots: mounted ? { index: false, follow: false } : {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  applicationName: "NAMES of G_D Across Cultures",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

const geistSans = Geist({
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.className + (mounted ? " dabanna-mounted" : "")} suppressHydrationWarning>
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="bg-background text-foreground">
        {!mounted && <ServiceWorkerRegister />}
        <WebMCPTools />
        <ThemeProvider
          attribute="class"
          defaultTheme={mounted ? "light" : "system"}
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>
            {mounted && <div className="dabanna-platform-bar"><a className="dabanna-wordmark" href="https://dabanna.org/">dabanna.</a><nav aria-label="Dabanna sections">{[["/","Today"],["/feed","Scroll"],["/bible","Bible"],["/timeline","Timeline"],["/names-of-god","Names of God"]].map(([path,label]) => <a key={path} href={path === "/names-of-god" ? "/names-of-god" : "https://dabanna.org" + path} aria-current={path === "/names-of-god" ? "page" : undefined}>{label}</a>)}</nav></div>}
            <main className="min-h-screen flex flex-col items-center">
              <div className="flex-1 w-full flex flex-col gap-5 items-center">
                <nav className="w-full flex justify-center border-b border-b-foreground/10 min-h-16">
                  <div className="w-full max-w-5xl flex flex-wrap gap-3 justify-between items-center p-3 px-5 text-sm">
                    <div className="flex flex-wrap gap-3 items-center font-semibold">
                      <Link href={"/"} className="flex items-center">
                        <span>NAMES of G</span>
                        <Logo size={14} className="mx-0.5" />
                        <span>D</span>
                      </Link>
                      <NavLinks />
                    </div>
                    <LocaleSwitcher />
                  </div>
                </nav>
                <div className="flex flex-col gap-20 max-w-5xl p-5">
                  {children}
                </div>

                <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16">
                  <ThemeSwitcher />
                </footer>
              </div>
            </main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
