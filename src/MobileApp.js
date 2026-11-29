import React, { useMemo, useRef } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";

import { NAV_KEYS, NAV_ITEMS } from "./constants/navigation";
import { useNavigation } from "./context/NavigationContext";
import { useCanvasFadeIn, useHeroAnimation } from "./hooks";
import MobileSidebar from "./components/shared/mobile/MobileSidebar";
import MobileHome from "./components/pages/home/mobile/MobileHome";
import MobileExperience from "./components/pages/experience/mobile/MobileExperience";
import MobileProjects from "./components/pages/projects/mobile/MobileProjects";
import MobileAbout from "./components/pages/about/mobile/MobileAbout";
import "./style/mobile/mobile.css";

const MOBILE_CANVAS_FADE_MS = 500;

const MobileApp = () => {
  const { nav } = useNavigation();

  const pageRef = useRef(null);
  const { canvasVisible, canvasReady } = useCanvasFadeIn(MOBILE_CANVAS_FADE_MS);

  const navKey = useMemo(
    () => (NAV_ITEMS.includes(nav) ? nav : NAV_KEYS.HOME),
    [nav]
  );

  useHeroAnimation({
    enabled: canvasReady && navKey === NAV_KEYS.HOME,
    titleSelector: ".m-letter",
    subtitleSelector: ".ml12 .m-lettera",
  });

  return (
    <div className="m-root">
      <div className={`m-shell ${canvasVisible ? "is-visible" : ""}`}>
        <div className="m-content">
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={navKey}
              nodeRef={pageRef}
              timeout={650}
              classNames="m-page"
              unmountOnExit
            >
              <div ref={pageRef} className="m-pageHost">
                {navKey === NAV_KEYS.HOME && canvasReady && <MobileHome />}
                {navKey === NAV_KEYS.EXPERIENCE && <MobileExperience />}
                {navKey === NAV_KEYS.PROJECTS && <MobileProjects />}
                {navKey === NAV_KEYS.ABOUT && <MobileAbout />}
              </div>
            </CSSTransition>
          </SwitchTransition>
        </div>
        <div className="m-nav">
          <MobileSidebar />
        </div>
      </div>
    </div>
  );
};

export default React.memo(MobileApp);