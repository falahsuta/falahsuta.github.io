import React, { useState, useEffect, useRef } from "react";
import { makeStyles } from "@material-ui/styles";
import { CSSTransition } from "react-transition-group";

import { NAV_KEYS } from "../../../constants/navigation";
import { useNavigation } from "../../../context/NavigationContext";
import { HOME_CONTENT } from "../../../data";
import { useHeroAnimation, renderAnimatedChars } from "../../../hooks";
import ContentAbout from "../about/ContentAbout";
import ContentProject from "../projects/ContentProject";
import Experience from "../experience/Experience";
import "../../../style/Content.css";

const useStyles = makeStyles({
  header: {
    top: "110px",
    left: "40px",
    fontSize: "30px",
    cursor: "normal",
    color: "var(--color-hero)",
    fontFamily: "var(--font-primary)",
  },
});

const paragraph = {
  fontSize: "12px",
  marginTop: "95px",
  marginLeft: "41px",
  opacity: "0.6",
  userSelect: "none",
};

const Content = ({ canvasReady = true }) => {
  const [home, setHome] = useState(false);
  const { nav } = useNavigation();

  const classes = useStyles();
  const hasPlayedInitialRef = useRef(false);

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
          <h1 className={`ml10 ${classes.header}`}>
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
        <p className={`${classes.header} ml12`} style={paragraph}>
          {renderAnimatedChars(HOME_CONTENT.subtitle, "lettera")}
        </p>
      )}

      <CSSTransition
        in={nav === NAV_KEYS.EXPERIENCE}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div>{nav === NAV_KEYS.EXPERIENCE && <Experience />}</div>
      </CSSTransition>

      <CSSTransition
        in={nav === NAV_KEYS.PROJECTS}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div>{nav === NAV_KEYS.PROJECTS && <ContentProject />}</div>
      </CSSTransition>

      {nav && (
        <CSSTransition
          in={nav === NAV_KEYS.ABOUT}
          timeout={4300}
          classNames="alert"
          unmountOnExit
        >
          <div>{nav === NAV_KEYS.ABOUT && <ContentAbout />}</div>
        </CSSTransition>
      )}
    </div>
  );
};

export default React.memo(Content);
