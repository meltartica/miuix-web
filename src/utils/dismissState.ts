import { createContext, useContext } from "react";

export const DismissStateContext = createContext<(() => void) | undefined>(undefined);

export function useDismissState(): (() => void) | undefined {
  return useContext(DismissStateContext);
}
