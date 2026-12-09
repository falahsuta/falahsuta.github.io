import React, { useEffect, useRef } from "react";
import { isMobile } from "react-device-detect";

import ScrollHint from "../ScrollHint";

const MobileHorizontalCardList = ({ items, getKey, renderItem, getMargin }) => {
  const scrollerRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || isMobile) return;

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="m-horizontal-container">
      <div ref={scrollerRef} className="m-horizontal-scroller">
        {items.map((item, index) => (
          <div
            key={getKey(item, index)}
            className="m-horizontal-item"
            style={{ margin: getMargin(index) }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>

      <div className="m-horizontal-hint">
        <ScrollHint direction={isMobile ? "left" : "up"} />
      </div>
    </div>
  );
};

export default React.memo(MobileHorizontalCardList);
