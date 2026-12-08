import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { CSSTransition } from "react-transition-group";

const Modal = ({ open, onClose, children }) => {
  const backdropRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return createPortal(
    <CSSTransition
      in={open}
      nodeRef={backdropRef}
      timeout={{ enter: 260, exit: 220 }}
      classNames="modal-slide"
      unmountOnExit
    >
      <div
        ref={backdropRef}
        className="modal-backdrop"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div className="modal-content">{children}</div>
      </div>
    </CSSTransition>,
    document.body
  );
};

export default React.memo(Modal);
