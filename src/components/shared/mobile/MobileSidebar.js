import React from "react";

import { NAV_ITEMS } from "../../../constants/navigation";
import { useNavigation } from "../../../context/NavigationContext";

const MobileSidebar = () => {
  const { nav, setNav } = useNavigation();

  return (
    <div className="m-menuGrid">
      {NAV_ITEMS.map((menu) => (
        <button
          key={menu}
          type="button"
          className={`m-menuItem ${nav === menu ? "is-selected" : ""}`}
          onClick={() => setNav(menu)}
        >
          {menu}
        </button>
      ))}
    </div>
  );
};

export default React.memo(MobileSidebar);
