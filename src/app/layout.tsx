import type { Metadata } from "next";
import "./globals.css";
import MuiThemeProvider from "../components/MuiThemeProvider";
import AppLayout from "../components/Layout";

// Инициализация мок-сервера в режиме разработки для имитации API.
// Initialize mock server in development mode for API simulation.
if (typeof window !== "undefined") {
  import("../mocks/browser").then(({ worker }) => {
    worker.start();
  });
}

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
      <body>
        <MuiThemeProvider>
          <AppLayout>{children}</AppLayout>
        </MuiThemeProvider>
      </body>
    </html>
  );
}
