import type { Metadata } from "next";
import { IS_PREVIEW, PRIVATE_ROBOTS, SITE_NAME } from "./lib/seo";
import { SITE_URL } from "./lib/site-url";
import { cookies } from "next/headers";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import "./premium.css";
import "./story-studio.css";
import "./site-loading.css";
import "./sculptures.css";
import RegisterSW from "./components/webworkers/RegisterSW";
import SiteChrome from "./components/layout/SiteChrome";
import ThemeProvider from "./components/layout/ThemeProvider";
import { resolveTheme, THEME_COOKIE } from "./lib/theme";
import { getFooterData } from "./lib/footer/get-footer-data";
import SiteLoadingScreen from "./components/layout/SiteLoadingScreen";
import { siteLoadingBootstrap } from "./components/layout/site-loading";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  robots: IS_PREVIEW ? PRIVATE_ROBOTS : undefined,
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  icons: {
    icon: [{ url: "/favicon-mark.png", type: "image/png" }],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const theme = resolveTheme(cookieStore.get(THEME_COOKIE)?.value);
  const footerData = await getFooterData();

  return (
    <html
      lang="en"
      data-theme={theme}
      suppressHydrationWarning
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/canopy-mark-mask.png" />
        <script dangerouslySetInnerHTML={{ __html: `try{if(!document.cookie.split('; ').some(function(v){return v.indexOf('canopy-theme=')===0}))document.documentElement.dataset.theme=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){}` }} />
        <script dangerouslySetInnerHTML={{ __html: siteLoadingBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        <SiteLoadingScreen />
        <ThemeProvider initialTheme={theme}>
          <RegisterSW />
          <SiteChrome initialTheme={theme} footerData={footerData}>
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
