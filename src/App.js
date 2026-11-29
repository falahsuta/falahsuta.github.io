import React from "react";
import { isMobile } from "react-device-detect";

import { useFontsReady } from "./hooks";
import Boxer from "./components/shared/Boxer";
import MobileApp from "./MobileApp";

const App = () => {
  const fontsReady = useFontsReady();

  if (!fontsReady) {
    return null;
  }

  return <>{isMobile ? <MobileApp /> : <Boxer />}</>;
};

export default React.memo(App);
