"use client";

// Клиентский провайдер MUI для Next.js App Router.
// Client MUI provider for Next.js App Router.
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import type { ReactNode } from "react";

// Тема MUI — задаёт цветовую палитру, типографику и настройки компонентов.
// MUI theme — defines the color palette, typography, and component settings.
const customTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
  },
  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",
  },
});

// Обёртка приложения с темой MUI и базовыми стилями.
// Application wrapper with MUI theme and baseline styles.
export default function MuiThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={customTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
