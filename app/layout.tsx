import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minha Vida É Uma Novela - Kwai",
  description: "Transforme sua história em uma mini novela!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
