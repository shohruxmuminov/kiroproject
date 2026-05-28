import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "CDI Master AI — Premium IELTS & CEFR Preparation",
  description:
    "Modern AI-powered IELTS preparation platform with Listening, Reading, Writing, AI Speaking simulator, certificates and more.",
  manifest: "/manifest.webmanifest",
  themeColor: "#1e5be8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
