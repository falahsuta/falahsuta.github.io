import React, { createContext, useContext, useMemo, useState } from "react";
import { NAV_KEYS } from "../constants/navigation";

const NavigationContext = createContext(null);

export const NavigationProvider = ({
  initialNav = NAV_KEYS.HOME,
  children,
}) => {
  const [nav, setNav] = useState(initialNav);

  const value = useMemo(() => ({ nav, setNav }), [nav]);

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return ctx;
};
