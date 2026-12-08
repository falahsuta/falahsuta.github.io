import React from "react";

const DetailDialogShell = ({ width = 440, footer, children }) => {
  return (
    <div className="dialog-shell-root">
      <div
        className="dialog-shell-paper"
        style={{ width: `min(${width}px, calc(100vw - 32px))` }}
      >
        <div
          className={`dialog-shell-body ${
            footer ? "" : "dialog-shell-body--no-footer"
          }`}
        >
          {children}
        </div>
        {footer && <div className="dialog-shell-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default React.memo(DetailDialogShell);
