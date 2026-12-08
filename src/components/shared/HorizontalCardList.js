import React from "react";
import ScrollHorizontal from "react-scroll-horizontal";

import ScrollHint from "./ScrollHint";

const getDefaultMargin = (index) =>
  index % 2 === 0 ? (index === 0 ? "50px 35px" : "50px 45px") : "100px 45px";

const HorizontalCardList = ({
  items,
  getKey,
  renderItem,
  getMargin = getDefaultMargin,
}) => {
  return (
    <div
      style={{
        height: "22.7em",
        width: "530px",
        borderRadius: "20px",
      }}
    >
      <ScrollHorizontal>
        {items.map((item, index) => (
          <div key={getKey(item, index)} style={{ margin: getMargin(index) }}>
            {renderItem(item, index)}
          </div>
        ))}
      </ScrollHorizontal>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "32px",
        }}
      >
        <ScrollHint direction="up" />
      </div>
    </div>
  );
};

export default React.memo(HorizontalCardList);
