import React from "react";
import GridOfLogo from "./GridOfLogo";
import { ABOUT_CONTENT } from "../../../data";

const ContentAbout = () => {
  return (
    <div
      style={{
        fontFamily: "var(--font-primary)",
        position: "absolute",
        marginTop: "20px",
        marginLeft: "20px",
        width: "510px",
        height: "900px",
        userSelect: "none",
      }}
    >
      <h2 style={{ color: "var(--color-text-primary)" }}>{ABOUT_CONTENT.title}</h2>
      <div style={{ lineHeight: 1.6, color: "var(--color-text-secondary)" }}>
        {`${ABOUT_CONTENT.desc} ${ABOUT_CONTENT.contact}`}
      </div>

      <GridOfLogo />
    </div>
  );
};

export default React.memo(ContentAbout);
