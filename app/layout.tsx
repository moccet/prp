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
    default: "Blood Tests London | The Wellness",
    template: "%s | The Wellness"
  },
  description: "Same-day private blood tests in London. Comprehensive health screening, hormone panels, vitamin tests. Expert analysis with fast results.",
  openGraph: {
    title: 'Blood Tests London | The Wellness',
    description: 'Same-day private blood tests in London. Comprehensive health screening with fast results.',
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
