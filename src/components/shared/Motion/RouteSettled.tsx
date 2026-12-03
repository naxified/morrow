"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { routeSettled } from "./morph";

/** Tells a running page morph that the new route has rendered. */
export function RouteSettled() {
  const path = usePathname();
  useLayoutEffect(() => {
    routeSettled();
  }, [path]);
  return null;
}
