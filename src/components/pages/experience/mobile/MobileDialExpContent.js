import React, { useMemo, useState } from "react";
import { getSocialLink } from "../../../../data";
import DetailDialogShell from "../../../shared/DetailDialogShell";
import Logo from "../../about/Logo";

const MobileDialExpContent = ({ header, data }) => {
  const rawDescriptions = data?.descriptions;

  const bulletItems = useMemo(() => {
    if (!Array.isArray(rawDescriptions)) return [];
    return rawDescriptions
      .filter((item) => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [rawDescriptions]);

  const hasBullets = bulletItems.length > 0;

  const pageSize = 4;
  const totalPages = hasBullets && bulletItems.length > pageSize ? 2 : 1;
  const shouldPaginate = totalPages > 1;

  const [page, setPage] = useState(0);

  const visibleBullets = useMemo(() => {
    if (!hasBullets) return [];
    if (!shouldPaginate) return bulletItems;
    const start = page * pageSize;
    return bulletItems.slice(start, start + pageSize);
  }, [bulletItems, hasBullets, page, shouldPaginate]);

  const resumeLogo = getSocialLink("resume");

  return (
    <DetailDialogShell
      height={data?.mobileHeight ?? data?.height}
      mobileHeight={data?.mobileHeight ?? data?.height}
      mobileExtraHeight={4}
    >
      <h2 className="dialog-title">My Experience in {header}</h2>
      <h4 className="dialog-stacks">{`Stacks: ${data.stacks}`}</h4>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <h3 className="dialog-section-heading" style={{ marginBottom: "-3px" }}>
          Descriptions
        </h3>
      </div>

      {!hasBullets && (
        <p className="dialog-body">
          {typeof rawDescriptions === "string" ? rawDescriptions : ""}
        </p>
      )}

      {hasBullets && (
        <ul className="dialog-bullets">
          {visibleBullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {shouldPaginate && (
        <div className="dialog-pagination">
          <button
            type="button"
            className="dialog-pagination-btn"
            aria-label="Previous page"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            <i className="ri-arrow-left-s-line" />
          </button>

          <span style={{ minWidth: "44px", textAlign: "center" }}>
            {page + 1}/{totalPages}
          </span>

          <button
            type="button"
            className="dialog-pagination-btn"
            aria-label="Next page"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      )}

      <div className="dialog-footer-action">
        <Logo
          text={resumeLogo?.text}
          rep={resumeLogo?.rep}
          linkto={resumeLogo?.href}
          iconClass={resumeLogo?.iconClass}
        />
      </div>
    </DetailDialogShell>
  );
};

export default React.memo(MobileDialExpContent);
