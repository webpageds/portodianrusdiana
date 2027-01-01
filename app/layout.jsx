import "./globals.css";

export const metadata = {
  title: "Dian Rusdiana — Accounting, Finance & Digital Technology",
  description: "Portfolio Dian Rusdiana: Accounting & Finance, digital systems, research, technology, and creative projects.",
  openGraph: {
    title: "Dian Rusdiana — Personal Portfolio",
    description: "Accounting & Finance | Technology | Creative",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="id"><head><link rel="preload" as="image" href="https://raw.githubusercontent.com/webpageds/portodianrusdiana/main/Background%20Portofolio.png" fetchPriority="high"/><link rel="preload" as="image" href="https://raw.githubusercontent.com/webpageds/portodianrusdiana/main/Background%20Mobile.jpeg" media="(max-width: 700px)" fetchPriority="high"/></head><body>{children}</body></html>;
}
