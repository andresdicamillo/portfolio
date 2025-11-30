import "./globals.css";
import { ReactNode } from "react";

// This file is only needed for the root layout
// The actual layout is in [locale]/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
