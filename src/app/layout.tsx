import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Beylikdüzü Özel Hastane | 24/7 Sağlık Hizmeti',
  description: 'Beylikdüzü\'nde güvenilir, uzman doktor kadrosuyla 24/7 hizmet veren özel hastane. Randevu almak ve bilgi için hemen tıklayın.',
  openGraph: {
    "title": "Beylikdüzü Özel Hastane | 24/7 Sağlık Hizmeti",
    "description": "İstanbul Beylikdüzü'nde uzman doktorlarla hızlı ve güvenilir tedavi.",
    "type": "website"
  },
};

const sourceSans3 = Source_Sans_3({ variable: "--font-source-sans-3", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
