import React from "react";

import { EXPERIENCE_DETAIL_BY_HEADER } from "../../../data";
import ShowcaseCard from "../../shared/ShowcaseCard";
import DialExp from "./DialExp";

const ExpCard = ({ header, role, tenure, text, logo, splitMeta }) => {
  const metaText = splitMeta
    ? [role, tenure].filter(Boolean).join("\n")
    : [role, tenure].filter(Boolean).join(" | ");

  return (
    <ShowcaseCard
      width={340}
      logo={logo}
      header={header}
      metaText={metaText}
      body={text}
      ctaLabel="Experience Details"
      renderDialog={() => (
        <DialExp header={header} data={EXPERIENCE_DETAIL_BY_HEADER[header]} />
      )}
    />
  );
};

export default React.memo(ExpCard);
