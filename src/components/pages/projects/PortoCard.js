import React, { useMemo, useState } from "react";

import { PROJECTS_DETAIL_BY_HEADER } from "../../../data";
import ShowcaseCard from "../../shared/ShowcaseCard";
import DialProj from "./DialProj";

const FALLBACK_IMAGE_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Git_icon.svg/2000px-Git_icon.svg.png";

const PortoCard = ({ header, text }) => {
  const [mediaFailed, setMediaFailed] = useState(false);

  const mediaUrl = useMemo(() => {
    const primary = PROJECTS_DETAIL_BY_HEADER[header]?.gif || "";
    if (!primary || mediaFailed) {
      return FALLBACK_IMAGE_URL;
    }
    return primary;
  }, [mediaFailed, header]);

  return (
    <ShowcaseCard
      width={320}
      mediaUrl={mediaUrl}
      onMediaError={() => setMediaFailed(true)}
      header={header}
      body={text}
      ctaLabel="Documentation"
      renderDialog={() => (
        <DialProj header={header} data={PROJECTS_DETAIL_BY_HEADER[header]} />
      )}
    />
  );
};

export default React.memo(PortoCard);
