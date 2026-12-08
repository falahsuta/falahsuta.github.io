import React from "react";

import { PROJECTS_LIST } from "../../../../data";
import MobileHorizontalCardList from "../../../shared/mobile/MobileHorizontalCardList";
import PortoCard from "../PortoCard";

const getProjectMargin = (index) =>
  index % 2 === 0 ? (index === 0 ? "50px 35px" : "50px 45px") : "100px 45px";

const MobileProjects = () => {
  return (
    <div className="m-page">
      <MobileHorizontalCardList
        items={PROJECTS_LIST}
        getKey={(element) => element.header}
        getMargin={getProjectMargin}
        renderItem={(element) => (
          <PortoCard header={element.header} text={element.text} />
        )}
      />
    </div>
  );
};

export default React.memo(MobileProjects);
