import React from "react";

import { EXPERIENCE_LIST } from "../../../../data";
import MobileHorizontalCardList from "../../../shared/mobile/MobileHorizontalCardList";
import ExpCard from "../ExpCard";
import MobileDialExp from "./MobileDialExp";

const getExperienceMargin = (index) =>
  index % 2 === 0 ? "50px 15px" : "100px 25px";

const MobileExperience = () => {
  return (
    <div className="m-page">
      <MobileHorizontalCardList
        items={EXPERIENCE_LIST}
        getKey={(element) => element.header}
        getMargin={getExperienceMargin}
        renderItem={(element) => (
          <ExpCard {...element} DialogContentComponent={MobileDialExp} />
        )}
      />
    </div>
  );
};

export default React.memo(MobileExperience);
