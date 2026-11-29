import React from "react";
import Logo from "./Logo";
import { SOCIAL_LINKS } from "../../../data";

const GridOfLogo = () => {
  return (
    <div
      style={{
        marginTop: "28px",
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "16px",
        paddingRight: "24px",
        boxSizing: "border-box",
      }}
    >
      {SOCIAL_LINKS.map((item) => (
        <Logo
          key={item.key}
          text={item.text}
          linkto={item.href}
          rep={item.rep}
          iconClass={item.iconClass}
        />
      ))}
    </div>
  );
};

export default React.memo(GridOfLogo);
