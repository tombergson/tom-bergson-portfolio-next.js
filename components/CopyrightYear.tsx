"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => String(new Date().getFullYear()),
    () => "2027"
  );

  return <>{year}</>;
}
