import React from "react";
import { getSocialLink } from "../../../data";
import DetailDialogShell from "../../shared/DetailDialogShell";
import Logo from "../about/Logo";

const DialProj = ({ header, data }) => {
  const githubLogo = getSocialLink("github");

  return (
    <DetailDialogShell
      height={data?.height}
      mobileHeight={data?.mobileHeight}
    >
      <h2 className="dialog-title">{header}</h2>
      <h4 className="dialog-stacks">{`Stacks: ${data.stacks}`}</h4>
      <div style={{ height: "180px" }}>
        <img
          style={{
            borderRadius: "8px",
            marginLeft: "25px",
            marginBottom: "-5px",
            cursor: "pointer",
          }}
          onClick={() => window.open(data.giflink, "_blank")}
          src={data.gif}
          alt={`${header} preview`}
        />
      </div>
      <p className="dialog-caption">(Click the image for clarity)</p>

      <h3 className="dialog-section-heading">Descriptions</h3>
      <p className="dialog-body">{data.descriptions}</p>
      <h3 className="dialog-section-heading" style={{ marginBottom: "-8px" }}>
        Features
      </h3>
      <p className="dialog-body">{data.features}</p>

      <div
        className="dialog-footer-action"
        style={header === "15-Puzzle Solver" ? { marginTop: "30px" } : undefined}
      >
        <Logo
          text={githubLogo?.text || "Github"}
          rep="Repository"
          linkto={data.linkto}
          iconClass={githubLogo?.iconClass}
        />
      </div>
    </DetailDialogShell>
  );
};

export default React.memo(DialProj);
