import React from "react";
import { getSocialLink } from "../../../data";
import DetailDialogShell from "../../shared/DetailDialogShell";
import Logo from "../about/Logo";

const DialExp = ({ header, data }) => {
  const hasBullets = Array.isArray(data?.descriptions);
  const resumeLogo = getSocialLink("resume");

  return (
    <DetailDialogShell
      height={data?.height}
      mobileHeight={data?.mobileHeight}
    >
      <h2 className="dialog-title">My Experience in {header}</h2>
      <h4 className="dialog-stacks">{`Stacks: ${data.stacks}`}</h4>

      <h3 className="dialog-section-heading">Descriptions</h3>

      {!hasBullets && (
        <p className="dialog-body">{data?.descriptions || ""}</p>
      )}

      {hasBullets && (
        <ul className="dialog-bullets">
          {data.descriptions
            .filter((item) => typeof item === "string" && item.trim())
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
      )}

      <div className="dialog-footer-action">
        <Logo
          text={resumeLogo?.text}
          rep={resumeLogo?.rep}
          linkto={resumeLogo?.href}
          iconClass={resumeLogo?.iconClass}
        />
      </div>
    </DetailDialogShell>
  );
};

export default React.memo(DialExp);
