import React, { useState } from "react";
import Modal from "./Modal";

const ShowcaseCard = ({
  width = 340,
  mediaUrl,
  onMediaError,
  logo,
  header,
  metaText,
  body,
  ctaLabel,
  renderDialog,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="showcase-card-wrap">
        <div
          className={`showcase-card ${
            metaText ? "showcase-card--with-meta" : ""
          }`}
          style={{ width }}
        >
          {mediaUrl && (
            <div
              className="showcase-card-media"
              style={{ backgroundImage: `url("${mediaUrl}")` }}
            >
              {onMediaError && (
                <img
                  src={mediaUrl}
                  alt=""
                  aria-hidden="true"
                  style={{ display: "none" }}
                  onError={onMediaError}
                />
              )}
            </div>
          )}

          <div className="showcase-card-content">
            <h3 className="showcase-card-heading">
              {logo && (
                <img
                  src={logo}
                  alt={`${header} logo`}
                  className="showcase-card-logo"
                />
              )}
              <span className="showcase-card-title">{header}</span>
            </h3>

            {metaText && <div className="showcase-card-meta">{metaText}</div>}

            <p className="showcase-card-body">{body}</p>

            <button
              type="button"
              className="showcase-card-cta"
              onClick={() => setOpen(true)}
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        {open && renderDialog()}
      </Modal>
    </>
  );
};

export default React.memo(ShowcaseCard);
