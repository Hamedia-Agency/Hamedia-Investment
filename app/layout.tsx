import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";

// Configure Google Fonts
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Configure Local Cooper Font (heritage serif)
const cooper = localFont({
  src: [
    {
      path: "../public/fonts/Cooper/otf/Cooper-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Cooper/otf/Cooper-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Cooper/otf/Cooper-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Cooper/otf/Cooper-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-cooper",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hamediainvestment.com"),
  title: {
    default: "Hamedia Investments | Building Essential Ventures in Afghanistan",
    template: "%s | Hamedia Investments",
  },
  description:
    "Hamedia Investments develops and operates tangible real-asset projects across Afghanistan—spanning agriculture, renewable energy, logistics, and essential infrastructure.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hamedia Investments | Building Afghanistan's Future",
    description: "Showcasing Hamedia Investments' real-asset projects across agriculture, renewable energy, and essential infrastructure in Afghanistan.",
    url: "https://hamediainvestment.com",
    siteName: "Hamedia Investments",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamedia Investments",
    description: "Showcasing Hamedia Investments' real-asset projects across Afghanistan.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Hamedia Investments",
  "url": "https://hamediainvestment.com",
  "logo": "https://hamediainvestment.com/logo-preview.png",
  "description": "Hamedia Investments develops and operates real-asset projects across Afghanistan, with global presence in the United States, the Philippines, and Kabul.",
  "email": "info@hamediaagency.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kabul",
    "addressCountry": "Afghanistan"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "info@hamediaagency.com",
    "contactType": "general inquiries"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${cooper.variable} bg-[#1e1e1e] text-brand-charcoal antialiased font-sans`}
        suppressHydrationWarning
      >
        <Providers>
          <div className="flex flex-col min-h-screen overflow-x-clip">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <Toaster richColors position="bottom-right" />
          </div>
        </Providers>
      </body>
    </html>
  );
}
