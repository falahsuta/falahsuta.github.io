import React from "react";
import { isMobile } from "react-device-detect";
import ScrollHorizontal from "react-scroll-horizontal";

import { useTouchToWheel } from "../../../hooks";
import ScrollHint from "../ScrollHint";

const MobileHorizontalCardList = ({ items, getKey, renderItem, getMargin }) => {
  const ref = useTouchToWheel();

  return (
    <div
      style={{
        height: "calc(100dvh - var(--nav-height))",
        width: "100%",
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <div ref={ref} className="exp-scroll-wrapper">
        <ScrollHorizontal>
          {items.map((item, index) => (
            <div key={getKey(item, index)} style={{ margin: getMargin(index) }}>
              {renderItem(item, index)}
            </div>
          ))}
        </ScrollHorizontal>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "calc(var(--nav-height) + -10px)",
          left: 0,
          right: 0,
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <ScrollHint direction={isMobile ? "right" : "up"} />
      </div>
    </div>
  );
};

export default React.memo(MobileHorizontalCardList);
