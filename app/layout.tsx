import type { Metadata, Viewport } from "next";
import ChatWidget from "../components/chat/ChatWidget";
import { CartProvider } from "../contexts/CartContext";
import { AuthProvider } from "../contexts/AuthContext";
import GlobalSidebarWrapper from "../components/GlobalSidebarWrapper";
import "./globals.css";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: {
    default: "PRP & PRF Therapy London | Hair, Face & Joint Treatments | The Wellness",
    template: "%s | The Wellness"
  },
  description: "London's premier Platelet Rich Plasma (PRP) and PRF therapy clinic. Specialized treatments for hair loss, facial rejuvenation, joint pain, and skin quality. From £350 per session. 3 and 6-session packages with up to 20% discount.",
  keywords: [
    "PRP therapy London",
    "Platelet Rich Plasma London",
    "PRF treatment London",
    "PRP hair restoration London",
    "PRP facial London",
    "PRP joint treatment London",
    "PRP for hair loss",
    "Under eye PRF treatment",
    "Platelet therapy London",
    "Regenerative medicine London",
    "PRP cost London",
    "PRP price London",
    "Best PRP clinic London"
  ],
  openGraph: {
    title: 'PRP & PRF Therapy London | Hair, Face & Joint Treatments | The Wellness',
    description: "London's premier Platelet Rich Plasma (PRP) and PRF therapy clinic. Specialized treatments for hair loss, facial rejuvenation, joint pain, and skin quality. From £350 per session. 3 and 6-session packages with up to 20% discount.",
    url: 'https://www.thewellnesslondon.com/services/prp',
    siteName: 'The Wellness',
    images: [
      {
        url: 'https://www.thewellnesslondon.com/images/prp/1.jpg',
        width: 800,
        height: 1000,
        alt: 'PRP Therapy Treatment - Platelet Rich Plasma',
      }
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRP & PRF Therapy London | Hair, Face & Joint Treatments | The Wellness',
    description: "London's premier Platelet Rich Plasma (PRP) and PRF therapy clinic. From £350 per session. Package discounts available.",
    images: ['https://www.thewellnesslondon.com/images/prp/1.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>
        <AuthProvider>
          <CartProvider>
            <GlobalSidebarWrapper>
              {children}
            </GlobalSidebarWrapper>
            <ChatWidget />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
