import "./globals.css";

export const metadata = {
  title: "Dian Rusdiana — Personal Portfolio",
  description:
    "Personal portfolio of Dian Rusdiana — Accounting, Finance, Technology, and Creative Projects.",
  openGraph: {
    title: "Dian Rusdiana — Personal Portfolio",
    description: "Accounting • Finance • Technology • Creative",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
