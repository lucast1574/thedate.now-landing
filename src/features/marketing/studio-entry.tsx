"use client";

import { createContext, useContext, type ReactNode } from "react";

const ReferralContext = createContext("");

export function StudioReferral({
  code,
  children,
}: {
  code: string;
  children: ReactNode;
}) {
  return (
    <ReferralContext.Provider value={code}>{children}</ReferralContext.Provider>
  );
}

export default function StudioEntry({
  product,
  className,
  children,
  openWorkspace = false,
}: {
  product: "wedding" | "general";
  className?: string;
  children: ReactNode;
  openWorkspace?: boolean;
}) {
  const ref = useContext(ReferralContext);
  const host =
    product === "wedding" ? "studio.save.thedate.now" : "crea.thedate.now";
  const query = [openWorkspace ? "" : "own=1", ref ? `ref=${ref}` : ""]
    .filter(Boolean)
    .join("&");
  return (
    <a
      className={className}
      href={`https://${host}/${query ? `?${query}` : ""}`}
    >
      {children}
    </a>
  );
}
