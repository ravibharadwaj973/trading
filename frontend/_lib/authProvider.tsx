"use client";

import { Provider } from "react-redux";
import { store } from "../redux/store"; // Adjust path to your store

export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}