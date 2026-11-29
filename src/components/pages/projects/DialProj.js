import React from "react";
import { getSocialLink } from "../../../data";
import DetailDialogShell from "../../shared/DetailDialogShell";
import Logo from "../about/Logo";

const DialProj = ({ header, data }) => {
  const githubLogo = getSocialLink("github");

  return (
    <DetailDialogShell
      footer={
        <Logo
          text={githubLogo?.text || "Github"}
          rep="Repository"
          linkto={data.linkto}
          iconClass={githubLogo?.iconClass}
        />
      }
    >
      <h2 className="dialog-title">{header}</h2>
      <h4 className="dialog-stacks">{`Stacks: ${data.stacks}`}</h4>
      <div className="dialog-media">
        <img
          className="dialog-media-img"
          onClick={() => window.open(data.giflink, "_blank", "noopener,noreferrer")}
          src={data.gif}
          alt={`${header} preview`}
        />
        <p className="dialog-caption">(Click the image for clarity)</p>
      </div>

      <h3 className="dialog-section-heading">Descriptions</h3>
      <p className="dialog-body">{data.descriptions}</p>
      <h3 className="dialog-section-heading">Features</h3>
      <p className="dialog-body">{data.features}</p>
    </DetailDialogShell>
  );
};

export default React.memo(DialProj);
