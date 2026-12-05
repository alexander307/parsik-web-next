"use client";

// Клиентская обёртка Ant Design с ConfigProvider.
// Client Ant Design wrapper with ConfigProvider.
import { ConfigProvider } from "antd";
import type { ReactNode } from "react";
import { theme as antdTheme } from "antd";

// Тема Ant Design — задаёт цветовую палитру и настройки компонентов.
// Ant Design theme — defines the color palette and component settings.
const customTheme = {
  token: {
    colorPrimary: "#1976d2",
    fontFamily: "Arial, Helvetica, sans-serif",
  },
  algorithm: antdTheme.defaultAlgorithm,
};

// Обёртка приложения с темой Ant Design.
// Application wrapper with Ant Design theme.
export default function AntdThemeWrapper({ children }: { children: ReactNode }) {
  return <ConfigProvider theme={customTheme}>{children}</ConfigProvider>;
}
