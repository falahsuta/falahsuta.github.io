import React, { useState, useEffect } from "react";
import "../../../style/Scroll.css";

// Used by View.js in shared, DialProj.js in projects, DialExp.js in experience
const Logo = (props) => {
  const [isShown, setIsShown] = useState(false);

  const getIconClassName = () => {
    if (props.iconClass && typeof props.iconClass === "object") {
      const cls = isShown ? props.iconClass.fill : props.iconClass.line;
      return typeof cls === "string" ? cls : "";
    }
    return "";
  };

  // On Hover
  const handleOpen = () => {
    setIsShown(true);
  };

  const handleClose = () => {
    if (!props.mobile) {
      setIsShown(false);
    }
  };

  useEffect(() => {
    if (props.mobile) {
      setIsShown(true);
    }
  }, [props.mobile]);

  return (
    <div
      className="vert-move1"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        color: props.mobile
          ? "var(--color-text-muted)"
          : isShown
          ? "var(--color-text-primary)"
          : "var(--color-text-subtle)",
        userSelect: "none",
        cursor: "pointer",
        whiteSpace: "nowrap",
        lineHeight: 1,
      }}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onClick={() => window.open(props.linkto, "_blank", "noopener,noreferrer")}
    >
      <i
        style={{
          fontSize: props.mobile ? "27px" : "23px",
          lineHeight: 1,
          display: "inline-flex",
          alignItems: "center",
        }}
        className={getIconClassName()}
      />
      <span
        style={{
          fontSize: props.mobile ? "17px" : "14px",
          fontFamily: "var(--font-primary)",
          lineHeight: 1,
        }}
      >
        {props.rep ? props.rep : props.text}
      </span>
    </div>
  );
};

export default React.memo(Logo);
