import React from "react";

import { useCanvasFadeIn } from "../../hooks";
import Content from "../pages/home/Content";
import Sidebar from "./Sidebar";

const CANVAS_FADE_MS = 600;

const Boxer = () => {
  const { canvasVisible, canvasReady } = useCanvasFadeIn(CANVAS_FADE_MS);

  return (
    <div className="boxer-viewport">
      <div className={`boxer-canvas ${canvasVisible ? "is-visible" : ""}`}>
        <div className="boxer-paper">
          <div className="boxer-main">
            <div className="boxer-main-inner">
              <Content canvasReady={canvasReady} />
            </div>
          </div>
          <div className="boxer-sidebar">
            <div className="boxer-sidebar-inner">
              <Sidebar canvasReady={canvasReady} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Boxer);
