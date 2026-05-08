import type { PropsWithChildren } from "react";

import { AuthProvider } from "./AuthProvider";

export function AppProvider({ children }: PropsWithChildren) {
  return <AuthProvider>{children}</AuthProvider>;
}
