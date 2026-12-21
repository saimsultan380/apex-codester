"use client";

import { SiteHeader } from "@/components/layout/site-header";
import { Preloader } from "@/components/motion/preloader";
import { ScrollBridge } from "@/components/motion/scroll-bridge";
import { easeOut } from "@/lib/ease";
import { ReactLenis } from "lenis/react";
import { type ReactNode } from "react";

export function SiteFrame({
  children,
  footer,
  skipPreloader = false,
}: {
  children: ReactNode;
  footer?: ReactNode;
  skipPreloader?: boolean;
}) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        duration: 0.9,
        easing: easeOut,
        anchors: true,
      }}
    >
      {!skipPreloader ? <Preloader /> : null}
      <ScrollBridge />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="relative z-[2] flex-1 outline-none">
        {children}
      </main>
      {footer}
    </ReactLenis>
  );
}
