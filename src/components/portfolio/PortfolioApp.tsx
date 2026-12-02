"use client";

import dynamic from "next/dynamic";
import type { Endorsement } from "@/content/portfolio";

const Splash = () => (
  <div style={{ minHeight: "100vh", background: "var(--navy)" }} />
);

// The portfolio measures the browser window, so it only runs in the browser.
// It switches between its desktop and phone layouts itself as the window resizes.
const Portfolio = dynamic(() => import("./PortfolioDesktop"), {
  ssr: false,
  loading: Splash,
});

export default function PortfolioApp({
  approved,
}: {
  approved: Endorsement[];
}) {
  return <Portfolio approved={approved} />;
}
