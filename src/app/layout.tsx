import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Self.xyz Human Directory",
  description: "A cryptographic chain: verified human → authorized agent → trusted action.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-slate-900 bg-[#fafafa]">
        {children}
      </body>
    </html>
  );
}
