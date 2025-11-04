import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ridam Raj | MCA Student & Developer | C++ | Linux | SDLC",
  description:
    "Professional portfolio of Ridam Raj, an MCA student at Lovely Professional University specializing in C++, SDLC, Networking, Linux, and Video Editing. Experienced in international competitions and hackathons.",
  keywords: [
    "Ridam Raj",
    "MCA",
    "Computer Applications",
    "Developer",
    "LPU",
    "Lovely Professional University",
    "C++",
    "SDLC",
    "Software Development Life Cycle",
    "Network Security",
    "Linux Administration",
    "Video Editing",
    "Open Source",
    "Portfolio",
    "Computer Science",
    "MOTOGP",
    "Hackathons",
    "TechBuzz",
  ],
  authors: [{ name: "Ridam Raj" }],
  creator: "Ridam Raj",
  publisher: "Ridam Raj",
  generator: "v0.app",
  robots: "index, follow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "Portfolio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.com",
    siteName: "Ridam Raj Portfolio",
    title: "Ridam Raj | MCA Student & Developer | C++ | Linux | SDLC",
    description:
      "Professional portfolio of Ridam Raj, an MCA student at LPU specializing in software development and technology.",
    images: [
      {
        url: "/ridam-raj-portfolio.jpg",
        width: 800,
        height: 400,
        alt: "Ridam Raj Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridam Raj | MCA Student & Developer",
    description: "Professional portfolio of Ridam Raj, an MCA student at LPU.",
    creator: "@ridamraj",
    images: ["/ridam-raj-twitter.jpg"],
  },
  alternates: {
    canonical: "https://your-domain.com",
  },
  verification: {
    google: "google-site-verification-code",
    other: {
      "linkedin-site-verification": "linkedin-verification-code",
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Ridam Raj",
            url: "https://your-domain.com",
            jobTitle: "MCA Student & Software Developer",
            description:
              "MCA student at Lovely Professional University specializing in software development, networking, and technology",
            affiliation: {
              "@type": "Organization",
              name: "Lovely Professional University",
            },
            knowsAbout: ["Software Development", "C++", "SDLC", "Networking", "Linux", "Video Editing"],
            worksFor: {
              "@type": "EducationalOrganization",
              name: "Lovely Professional University",
              url: "https://www.lpu.in/",
            },
          })}
        </script>
      </head>
      <body className={`${geist.className} antialiased`}>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
