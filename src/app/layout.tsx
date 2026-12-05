import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getPortfolioData } from "@/lib/store";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: data.settings.siteTitle,
      template: `%s | ${data.profile.fullName}`,
    },
    description: data.settings.siteDescription,
    keywords: [
      data.profile.fullName,
      "Full-Stack Software Developer",
      "Computer Engineer",
      "GIS Application Developer",
      "Government Information Systems",
      "Next.js",
      "React",
      "TypeScript",
      "Electron",
      "Bago City",
      "Philippines",
    ],
    authors: [{ name: data.profile.fullName, url: data.profile.githubUrl }],
    openGraph: {
      type: "website",
      title: data.settings.siteTitle,
      description: data.settings.siteDescription,
      siteName: data.profile.fullName,
      images: data.settings.ogImageUrl ? [{ url: data.settings.ogImageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: data.settings.siteTitle,
      description: data.settings.siteDescription,
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getPortfolioData();

  return (
    <html
      lang="en"
      data-theme={data.settings.defaultTheme || "dark"}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-grain min-h-screen antialiased">
        <ThemeProvider defaultTheme={data.settings.defaultTheme || "dark"}>
          <ScrollProgressBar />
          <Navbar profile={data.profile} />
          <CommandPalette
            profile={data.profile}
            projects={data.projects}
            skills={data.skills}
          />
          <main>{children}</main>
          <Footer profile={data.profile} />
        </ThemeProvider>
      </body>
    </html>
  );
}
