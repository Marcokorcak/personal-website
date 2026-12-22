"use client";
import { useSyncExternalStore } from "react";
import { BrandMark, defaultBrandVariant, isBrandVariant } from "./brand-mark";

const subscribe = () => () => {};
function selected() {
  const mark = new URLSearchParams(window.location.search).get("mark");
  return isBrandVariant(mark) ? mark : defaultBrandVariant;
}
export function HeaderMark() {
  return <BrandMark variant={useSyncExternalStore(subscribe, selected, () => defaultBrandVariant)} />;
}