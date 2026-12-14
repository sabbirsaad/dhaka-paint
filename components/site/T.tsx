"use client";

import type { ElementType, ComponentPropsWithoutRef } from "react";
import { useSite } from "./context";

type Props<E extends ElementType> = {
  k: string;
  /** inline fallbacks [bn, en] when the key is not in the database or built-in reference text */
  d?: [string, string];
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "children">;

/** Renders localized content text; HTML is only injected when the string contains tags (like the original). */
export function T<E extends ElementType = "span">({ k, d, as, ...rest }: Props<E>) {
  const { t } = useSite();
  const Tag = (as || "span") as ElementType;
  const v = t(k, d?.[0], d?.[1]);
  if (v.includes("<") && v.includes(">")) return <Tag {...rest} dangerouslySetInnerHTML={{ __html: v }} />;
  return <Tag {...rest}>{v}</Tag>;
}
