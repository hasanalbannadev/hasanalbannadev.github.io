import "./globals.css";

// 1. JSON-LD Schema Markup (Person Type for Google Knowledge Graph & SERP Image)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Md. Hasan Al Banna",
  "jobTitle": ["Flutter Developer", "Lab Instructor"],
  "worksFor": {
    "@type": "CollegeOrUniversity",
    "name": "Uttara University"
  },
  "url": "https://hasanalbannadev.github.io",
  "image": "https://hasanalbannadev.github.io/images/md-hasan-al-banna-flutter-developer.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Uttara, Dhaka",
    "addressCountry": "Bangladesh"
  },
  "sameAs": [
    "https://github.com/hasanalbannadev",
    "https://www.linkedin.com/in/md-hasan-al-banna-632302233/"
  ],
  "knowsAbout": [
    "Flutter",
    "Dart",
    "Riverpod",
    "Firebase",
    "REST API",
    "Mobile App Development",
    "Clean Architecture"
  ]
};

export const metadata = {
  metadataBase: new URL("https://hasanalbannadev.github.io"),
  title: "Md. Hasan Al Banna — Flutter Developer in Dhaka, Bangladesh",
  description:
    "Md. Hasan Al Banna is a Lab Instructor at Uttara University and a Flutter Developer in Dhaka, building Android apps with Dart, Riverpod, REST API and Firebase.",
  keywords: [
    "Md Hasan Al Banna",
    "Hasan Al Banna",
    "Flutter Developer",
    "Flutter Developer Bangladesh",
    "Flutter Developer Dhaka",
    "Dart Developer",
    "Android App Developer",
    "Riverpod",
    "Firebase",
    "Clean Architecture Flutter"
  ],
  authors: [{ name: "Md. Hasan Al Banna" }],
  creator: "Md. Hasan Al Banna",
  icons: { icon: "/logo.svg" },
  verification: {
    google: "O3P1kNKZjFa4mDVIi5MgD2zNxy0WVP6oAX47IcpE3SY",
  },
  openGraph: {
    title: "Md. Hasan Al Banna — Flutter Developer in Dhaka, Bangladesh",
    description: "Professional portfolio showcasing Flutter Android apps and clean architecture by Md. Hasan Al Banna.",
    url: "https://hasanalbannadev.github.io",
    siteName: "Md. Hasan Al Banna Portfolio",
    type: "website",
    images: [
      {
        url: "/images/md-hasan-al-banna-flutter-developer.jpg",
        width: 1200,
        height: 630,
        alt: "Md. Hasan Al Banna — Flutter Developer Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Hasan Al Banna — Flutter Developer in Dhaka, Bangladesh",
    description: "Professional portfolio showcasing Flutter Android apps.",
    images: ["/images/md-hasan-al-banna-flutter-developer.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Inter Font (Google Fonts) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* Google Structured Data / Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}