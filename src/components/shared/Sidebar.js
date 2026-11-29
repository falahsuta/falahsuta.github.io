import React, { useState, useEffect } from "react";
import { CSSTransition } from "react-transition-group";

import { NAV_ITEMS, NAV_KEYS } from "../../constants/navigation";
import { useNavigation } from "../../context/NavigationContext";
import "../../style/Sidebar.css";

const Sidebar = ({ canvasReady = true }) => {
  const { setNav } = useNavigation();

  const [onSelect, setOnSelect] = useState(NAV_KEYS.HOME);
  const [onMenu, setOnMenu] = useState("");
  const [icon, setIcon] = useState(false);
  const [first, setFirst] = useState(false);

  useEffect(() => {
    if (!canvasReady) return;

    const timer = setTimeout(() => {
      setFirst(true);
    }, 80);

    return () => clearTimeout(timer);
  }, [canvasReady]);

  const menus = NAV_ITEMS.map((menu) => {
    return (
      <div
        key={menu}
        className={`card ${menu === onSelect ? "selected-card" : ""}`}
        onMouseEnter={() => {
          setOnMenu(menu);
        }}
        onMouseLeave={() => {
          setOnMenu("");
        }}
        onClick={() => {
          if (onMenu !== onSelect) {
            setTimeout(() => {
              setIcon(true);
            }, 200);
            setOnSelect("");
            setTimeout(() => {
              setIcon(false);
            }, 900);

            setTimeout(() => {
              setOnSelect(menu);
              setNav(menu);
            }, 500);
          }
        }}
      >
        <span
          className={`card-text ${
            menu === onMenu && onSelect !== onMenu ? "moving-left" : ""
          } ${menu === NAV_KEYS.ABOUT ? "card-text-nowrap" : ""}`}
        >
          {menu}
        </span>

        <span className="blink card-underscore">
          {!icon && menu === onSelect && <span> _</span>}
        </span>
      </div>
    );
  });

  return (
    <CSSTransition in={first} timeout={4300} classNames="first" unmountOnExit>
      <div className="container-card">{menus}</div>
    </CSSTransition>
  );
};

export default React.memo(Sidebar);
