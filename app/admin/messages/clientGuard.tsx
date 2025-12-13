"use client";

import { useEffect, useState } from "react";

export default function ClientGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const auth = sessionStorage.getItem("adminAuth");
    if (!auth) {
      window.location.href = "/admin";
    } else {
      setAllowed(true);
    }
  }, []);

  if (!allowed) return null;

  return <>{children}</>;
}
