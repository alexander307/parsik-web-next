"use client";

// Готовит браузерный MSW до показа приложения.
// Prepares browser MSW before rendering the application.
import { useEffect, useState, type ReactNode } from "react";

export default function MockServiceWorker({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    import("./browser").then(async ({ worker }) => {
      await worker.start({ onUnhandledRequest: "bypass" });
      if (active) setReady(true);
    }).catch(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  if (!ready) return null;
  return children;
}
