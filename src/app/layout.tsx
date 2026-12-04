import type { Metadata } from "next";
import "./globals.css";

// Метаданные документа: заголовок и описание.
// Document metadata: title and description.
export const metadata: Metadata = {
  title: "Next.js App",
  description: "Application built with Next.js.",
};

// Корневой layout — задаёт оболочку HTML для всех страниц приложения.
// Root layout — provides the HTML wrapper for all application pages.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
