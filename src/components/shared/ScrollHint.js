import React from "react";
import "../../style/Scroll.css";

const HINT_CONFIG = {
  up: {
    icons: ["ri-arrow-up-s-line", "ri-arrow-drop-up-line"],
    label: "Scroll Up",
    stackClass: "scroll-hint-icons--vertical",
    iconAfter: false,
  },
  left: {
    icons: ["ri-arrow-drop-left-line", "ri-arrow-left-s-line"],
    label: "Swipe Left",
    stackClass: "scroll-hint-icons--horizontal",
    iconAfter: true,
  },
};

const ScrollHint = ({ direction = "up", style }) => {
  const config = HINT_CONFIG[direction] || HINT_CONFIG.up;

  const iconEl = (
    <span className={`scroll-hint-icons ${config.stackClass}`} aria-hidden="true">
      {config.icons.map((iconClass) => (
        <i key={iconClass} className={iconClass} />
      ))}
    </span>
  );

  return (
    <div className="scroll-hint vert-move" style={style}>
      {!config.iconAfter && iconEl}
      <span className="scroll-hint-label">{config.label}</span>
      {config.iconAfter && iconEl}
    </div>
  );
};

export default React.memo(ScrollHint);
