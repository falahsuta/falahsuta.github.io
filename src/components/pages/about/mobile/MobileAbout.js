import React from "react";
import { ABOUT_CONTENT } from "../../../../data";
import MobileGridOfLogo from "./MobileGridOfLogo";

const MobileAbout = () => {
  return (
    <div className="m-page">
      <div className="m-about">
        <h2 className="m-aboutTitle">{ABOUT_CONTENT.title}</h2>
        <div className="m-aboutDesc">{ABOUT_CONTENT.desc}</div>

        <div className="m-aboutLogos">
          <div className="m-aboutDesc">{ABOUT_CONTENT.contact}</div>
          <MobileGridOfLogo />
        </div>
      </div>
    </div>
  );
};

export default React.memo(MobileAbout);
