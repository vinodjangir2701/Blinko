"use client";

import { Provider } from "react-redux";
import store from "./store";
import CartSync from "@/app/components/users/CartSync";

export default function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      <CartSync />
      {children}
    </Provider>
  );
}