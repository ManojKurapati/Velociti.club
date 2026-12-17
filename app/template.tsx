"use client";

import { useEffect, useState } from "react";

// False until the first page has mounted, so the initial load paints
// immediately and only in-site navigations get the transition.
let hasMounted = false;

/** Soft fade-and-rise between pages. A template re-mounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasMounted);
  useEffect(() => {
    hasMounted = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
