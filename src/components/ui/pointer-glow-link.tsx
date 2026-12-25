"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { updatePointerGlow } from "@/lib/utils/pointer-glow";

type PointerGlowLinkProps = Omit<ComponentProps<typeof Link>, "onPointerMove">;

export function PointerGlowLink(props: PointerGlowLinkProps) {
  return <Link {...props} onPointerMove={updatePointerGlow} />;
}
