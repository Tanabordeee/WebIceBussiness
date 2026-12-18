import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Tracking from "./Tracking";

const plex = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F6F78",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tpices.com"),
  title: {
    default: "ร้านโก๋น้ำแข็ง บางคูวัด ปทุมธานี - ร้านน้ำแข็งใกล้ฉัน",
    template: "%s | ร้านโก๋น้ำแข็ง",
  },
  description:
    "ร้านโก๋น้ำแข็งให้บริการน้ำแข็งคุณภาพสูง เช่น น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และบริการเช่าถังน้ำแข็งในปทุมธานี ส่งถึงที่ในตำบลบางคูวัด เปิดทุกวัน 05:00–20:00",
  keywords: [
    "ร้านน้ำแข็ง ใกล้ฉัน",
    "ร้านน้ำแข็งใกล้ฉัน",
    "ร้านน้ำแข็ง",
    "ร้านน้ำแข็งปทุมธานี",
    "ส่งน้ำแข็ง บางคูวัด",
    "เช่าถังน้ำแข็ง",
    "น้ำแข็งหลอดเล็ก",
    "น้ำแข็งหลอดใหญ่",
    "น้ำแข็งซอง",
    "น้ำแข็งป่น",
    "โรงน้ำแข็ง",
    "สั่งน้ำแข็ง",
    "น้ำแข็งส่งด่วน",
    "ร้านน้ำแข็งปทุมธานี",
    "โรงน้ำแข็งปทุมธานี",
    "น้ำแข็งราคาถูก",
    "น้ำแข็งคุณภาพสูง",
    "น้ำแข็งสะอาด",
    "ส่งน้ำแข็งถึงที่",
    "น้ำแข็งสำหรับร้านอาหาร",
    "น้ำแข็งสำหรับคาเฟ่",
    "น้ำแข็งสำหรับบาร์",
    "น้ำแข็งงานอีเวนต์",
    "น้ำแข็งงานแต่งงาน",
    "น้ำแข็งงานเลี้ยง",
    "เช่าถังน้ำแข็งราคาถูก",
    "เช่าถังน้ำแข็ง บางคูวัด",
    "น้ำแข็งกระสอบ",
    "น้ำแข็งแพ็ค",
    "สั่งน้ำแข็งออนไลน์",
    "ส่งน้ำแข็งรายวัน",
    "บริการน้ำแข็งครบวงจร",
    "น้ำแข็งบางคูวัด",
    "น้ำแข็งเมืองปทุม",
    "ร้านน้ำแข็ง 24 ชั่วโมง",
    "ส่งน้ำแข็งเร็ว",
    "น้ำแข็งสำหรับตลาดสด",
    "น้ำแข็งสำหรับโรงแรม",
    "โก๋น้ำแข็ง",
    "tpices",
  ],
  openGraph: {
    title: "ร้านโก๋น้ำแข็ง - บริการน้ำแข็งครบวงจร ปทุมธานี",
    description:
      "บริการน้ำแข็งหลากหลายประเภท เช่น น้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และเช่าถังน้ำแข็ง ส่งถึงที่ในบางคูวัด เปิดทุกวัน 05:00–20:00",
    url: "https://www.tpices.com/",
    siteName: "ร้านโก๋น้ำแข็ง",
    type: "website",
    locale: "th_TH",
    images: [
      {
        url: "https://www.tpices.com/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "โลโก้ร้านโก๋น้ำแข็ง",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ร้านโก๋น้ำแข็ง - บริการน้ำแข็งครบวงจร ปทุมธานี",
    description:
      "น้ำแข็งคุณภาพสูง ส่งถึงที่ในบางคูวัด พร้อมบริการเช่าถังน้ำแข็ง เปิดทุกวัน 05:00–20:00",
    images: ["https://www.tpices.com/android-chrome-512x512.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    other: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    title: "ร้านโก๋น้ำแข็ง",
    statusBarStyle: "default",
    capable: true,
  },
  alternates: {
    canonical: "https://www.tpices.com/",
  },
  authors: [{ name: "ร้านโก๋น้ำแข็ง", url: "https://www.tpices.com" }],
  category: "food & beverage",
  other: {
    publisher: "ร้านโก๋น้ำแข็ง",
    "geo.region": "TH-13",
    "geo.placename": "ปทุมธานี",
    "geo.position": "13.9578;100.4996",
    ICBM: "13.9578, 100.4996",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.tpices.com/#business",
  name: "ร้านโก๋น้ำแข็ง",
  alternateName: "โก๋น้ำแข็ง tpices",
  description:
    "บริการน้ำแข็งครบวงจร ทั้งน้ำแข็งหลอดเล็ก หลอดใหญ่ ซอง ป่น และบริการเช่าถังน้ำแข็ง พร้อมจัดส่งถึงที่ในบางคูวัด",
  url: "https://www.tpices.com",
  telephone: "+66894448455",
  priceRange: "฿",
  image: "https://www.tpices.com/android-chrome-512x512.png",
  logo: "https://www.tpices.com/android-chrome-512x512.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "50/5 หมู่2 ถนน 345",
    addressLocality: "บางคูวัด",
    addressRegion: "ปทุมธานี",
    postalCode: "12000",
    addressCountry: "TH",
  },
  hasMap: "https://www.google.com/maps/search/?api=1&query=13.9578,100.4996",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.9578,
    longitude: 100.4996,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "05:00",
      closes: "20:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "ประเภทน้ำแข็ง",
    itemListElement: [
      {"@type": "Service",
          name: "น้ำแข็งหลอดเล็ก",
          description: "น้ำแข็งหลอดเล็กคุณภาพสูง เหมาะสำหรับเครื่องดื่ม"},
      {"@type": "Service",
          name: "น้ำแข็งหลอดใหญ่",
          description: "น้ำแข็งหลอดใหญ่ คงความเย็นได้นาน"},
      {"@type": "Service",
          name: "น้ำแข็งซอง",
          description: "น้ำแข็งบรรจุซอง สะดวกในการขนส่ง"},
      {"@type": "Service",
          name: "น้ำแข็งป่น",
          description: "น้ำแข็งป่น เย็นเร็ว เหมาะสำหรับเครื่องดื่มเย็น"},
      {"@type": "Service",
          name: "บริการเช่าถังน้ำแข็ง",
          description: "เช่าถังน้ำแข็งพร้อมน้ำแข็ง สำหรับงานอีเวนต์และธุรกิจ"},
    ],
  },
  // Delivery is limited to ต.บางคูวัด.
  areaServed: { "@type": "AdministrativeArea", name: "ตำบลบางคูวัด อำเภอเมืองปทุมธานี จังหวัดปทุมธานี" },
  currenciesAccepted: "THB",
  paymentAccepted: "Cash",
  sameAs: [
    "https://www.facebook.com/Koicesupplier",
    "https://www.google.com/maps/search/?api=1&query=13.9578,100.4996",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.tpices.com/#website",
  url: "https://www.tpices.com",
  name: "ร้านโก๋น้ำแข็ง",
  inLanguage: "th-TH",
  publisher: { "@id": "https://www.tpices.com/#business" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="ร้านโก๋น้ำแข็ง" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className={`${plex.className} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        {children}
        <Analytics />
        <Tracking />
      </body>
    </html>
  );
}