import React, { useState, useEffect, useRef } from "react";
import { CSSTransition } from "react-transition-group";

import { NAV_KEYS } from "../../../constants/navigation";
import { useNavigation } from "../../../context/NavigationContext";
import { HOME_CONTENT } from "../../../data";
import { useHeroAnimation, renderAnimatedChars } from "../../../hooks";
import ContentAbout from "../about/ContentAbout";
import ContentProject from "../projects/ContentProject";
import Experience from "../experience/Experience";
import "../../../style/Content.css";

const headerStyle = {
  top: "110px",
  left: "40px",
  fontSize: "30px",
  cursor: "default",
  color: "var(--color-hero)",
  fontFamily: "var(--font-primary)",
};

const paragraphStyle = {
  ...headerStyle,
  fontSize: "12px",
  marginTop: "95px",
  marginLeft: "41px",
  opacity: "0.6",
  userSelect: "none",
};

const Content = ({ canvasReady = true }) => {
  const [home, setHome] = useState(false);
  const { nav } = useNavigation();

  const hasPlayedInitialRef = useRef(false);
  const expRef = useRef(null);
  const projRef = useRef(null);
  const aboutRef = useRef(null);

  useEffect(() => {
    if (!canvasReady) {
      setHome(false);
      return;
    }

    if (nav === NAV_KEYS.HOME) {
      const delay = hasPlayedInitialRef.current ? 300 : 80;
      const timer = setTimeout(() => {
        hasPlayedInitialRef.current = true;
        setHome(true);
      }, delay);

      return () => clearTimeout(timer);
    }

    setHome(false);
  }, [nav, canvasReady]);

  useHeroAnimation({
    enabled: home,
    titleSelector: ".letter",
    subtitleSelector: ".ml12 .lettera",
  });

  return (
    <div className="content">
      {home && (
        <div>
          <h1 className="ml10" style={headerStyle}>
            <span
              style={{ marginBottom: "10px" }}
              className="text-wrapper letters"
            >
              {HOME_CONTENT.lines.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {renderAnimatedChars(line, "letter")}
                </span>
              ))}
            </span>
          </h1>
        </div>
      )}

      {home && (
        <p className="ml12" style={paragraphStyle}>
          {renderAnimatedChars(HOME_CONTENT.subtitle, "lettera")}
        </p>
      )}

      <CSSTransition
        in={nav === NAV_KEYS.EXPERIENCE}
        nodeRef={expRef}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div ref={expRef}>{nav === NAV_KEYS.EXPERIENCE && <Experience />}</div>
      </CSSTransition>

      <CSSTransition
        in={nav === NAV_KEYS.PROJECTS}
        nodeRef={projRef}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div ref={projRef}>{nav === NAV_KEYS.PROJECTS && <ContentProject />}</div>
      </CSSTransition>

      {nav && (
        <CSSTransition
          in={nav === NAV_KEYS.ABOUT}
          nodeRef={aboutRef}
          timeout={4300}
          classNames="alert"
          unmountOnExit
        >
          <div ref={aboutRef}>{nav === NAV_KEYS.ABOUT && <ContentAbout />}</div>
        </CSSTransition>
      )}
    </div>
  );
};

export default React.memo(Content);
