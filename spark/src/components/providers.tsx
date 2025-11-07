"use client";

import { Provider } from "react-redux";
import { useMemo } from "react";
import { makeStore } from "@/lib/store";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  const store = useMemo(() => makeStore(), []);

  return <Provider store={store}>{children}</Provider>;
};
