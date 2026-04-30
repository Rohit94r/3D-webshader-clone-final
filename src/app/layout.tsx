import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { shaderMetadata } from "@/components/shader-metadata";
import { STIX_Two_Text } from "next/font/google";
import "./globals.css";

const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: shaderMetadata.title,
  description: shaderMetadata.description,
  metadataBase: new URL(shaderMetadata.url),
  openGraph: {
    title: shaderMetadata.title,
    description: shaderMetadata.description,
    url: shaderMetadata.url,
    siteName: shaderMetadata.title,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${stix.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
