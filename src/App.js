import React from "react";

import { useFontsReady, useIsCompactLayout } from "./hooks";
import Boxer from "./components/shared/Boxer";
import MobileApp from "./MobileApp";

const App = () => {
  const fontsReady = useFontsReady();
  const isCompact = useIsCompactLayout();

  if (!fontsReady) {
    return null;
  }

  return <>{isCompact ? <MobileApp /> : <Boxer />}</>;
};

export default React.memo(App);
