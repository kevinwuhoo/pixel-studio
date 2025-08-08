import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pixel Art Studio",
  description: "FE take-home exercise",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
