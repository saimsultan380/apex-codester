"use client";

import { registerScroll } from "@/lib/scroll";
import { useLenis } from "lenis/react";
import { useCallback, useEffect } from "react";

export function ScrollBridge() {
  const onScroll = useCallback(() => {
    registerScroll().update();
  }, []);
  useLenis(onScroll, []);

  useEffect(() => {
    const trigger = registerScroll();
    const refresh = () => trigger.refresh();
    refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return null;
}
