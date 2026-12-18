import type { Metadata } from "next";
import "./globals.css";

const title = "Ian Aquino — AI Creative Specialist & Digital Creator";
const description = "AI video production, cinematic editing, graphic design, and AI workflow automation by Ian Aquino. Explore selected creative work and supporting web development projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://iandevportfolio.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, url: "/", siteName: "Ian Aquino Portfolio", type: "website", locale: "en_US",
    images: [{ url: "/media/posters/automotive-after-dark.webp", width: 1092, height: 576, alt: "Automotive / After dark — selected cinematic work by Ian Aquino" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/posters/automotive-after-dark.webp"] },
  icons: { icon: "/images/profile/profile.png", shortcut: "/images/profile/profile.png", apple: "/images/profile/profile.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0A0A0F] font-sans text-[#E2E8F0] antialiased">{children}</body>
    </html>
  );
}
