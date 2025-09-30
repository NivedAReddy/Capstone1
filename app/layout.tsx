	import type { Metadata } from "next";
import { Roboto, Playfair_Display } from 'next/font/google'
import "./globals.css";
import { AuthProvider } from "./features/auth/store/auth.context";

const roboto = Roboto({
  weight: ['500', '700'],
  subsets: ['latin'],
  variable: '--font-robot',
})

const playfair = Playfair_Display({
  weight: ['700'],
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: "Collegiate",
  description: "Simplify college applications. Build your future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${playfair.variable} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
