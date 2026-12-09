import React, { useState, useEffect, useRef } from "react";
import { CSSTransition } from "react-transition-group";

import { NAV_ITEMS, NAV_KEYS } from "../../constants/navigation";
import { useNavigation } from "../../context/NavigationContext";
import "../../style/Sidebar.css";

const Sidebar = ({ canvasReady = true }) => {
  const { nav, setNav } = useNavigation();

  const [onSelect, setOnSelect] = useState(nav || NAV_KEYS.HOME);
  const [onMenu, setOnMenu] = useState("");
  const [icon, setIcon] = useState(false);
  const [first, setFirst] = useState(false);
  const clickTimersRef = useRef([]);
  const menuRef = useRef(null);

  useEffect(() => {
    setOnSelect(nav || NAV_KEYS.HOME);
  }, [nav]);

  const clearClickTimers = () => {
    clickTimersRef.current.forEach((id) => clearTimeout(id));
    clickTimersRef.current = [];
  };

  useEffect(() => {
    return clearClickTimers;
  }, []);

  useEffect(() => {
    if (!canvasReady) return;

    const timer = setTimeout(() => {
      setFirst(true);
    }, 80);

    return () => clearTimeout(timer);
  }, [canvasReady]);

  const handleMenuClick = (menu) => {
    if (menu === onSelect) return;

    clearClickTimers();
    setOnSelect("");

    clickTimersRef.current = [
      setTimeout(() => setIcon(true), 200),
      setTimeout(() => {
        setOnSelect(menu);
        setNav(menu);
      }, 500),
      setTimeout(() => setIcon(false), 900),
    ];
  };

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
        onClick={() => handleMenuClick(menu)}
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
    <CSSTransition
      in={first}
      nodeRef={menuRef}
      timeout={4300}
      classNames="first"
      unmountOnExit
    >
      <div ref={menuRef} className="container-card">
        {menus}
      </div>
    </CSSTransition>
  );
};

export default React.memo(Sidebar);
