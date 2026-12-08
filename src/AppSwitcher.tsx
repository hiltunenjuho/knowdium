import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./AppSwitcher.css";

export type AppSwitcherId = "portfolio" | "pharmacy" | "knowdium" | "shifty";

export interface AppSwitcherLabels {
  open: string;
  close: string;
  menu: string;
  hint: string;
  portfolio: string;
  pharmacy: string;
  knowdium: string;
  shifty: string;
}

interface AppSwitcherProps {
  currentApp?: AppSwitcherId;
  labels: AppSwitcherLabels;
  assets: {
    portfolio: string;
    pharmacy: string;
    knowdium: string;
    knowdiumWordmark: string;
    shifty: string;
  };
  onOpen?: () => void;
}

const destinations = [
  { id: "portfolio", label: "Portfolio Website", href: "https://hiltunenjuho.github.io/" },
  { id: "pharmacy", label: "Pharmacy Finder", href: "https://hiltunenjuho.github.io/nearest-pharmacy-web/" },
  { id: "knowdium", label: "knowdium!", href: "https://hiltunenjuho.github.io/knowdium/" },
  { id: "shifty", label: "shifty", href: "https://shifty-demo.onrender.com/" },
] as const;

export function AppSwitcher({ currentApp, labels, assets, onOpen }: AppSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null);
      return;
    }

    function positionMenu() {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const margin = 16;
      const gap = 12;
      const triggerRect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const maxLeft = Math.max(margin, window.innerWidth - menuRect.width - margin);
      const left = Math.min(Math.max(triggerRect.left, margin), maxLeft);
      const belowTop = triggerRect.bottom + gap;
      const aboveTop = triggerRect.top - menuRect.height - gap;
      const top = belowTop + menuRect.height <= window.innerHeight - margin || aboveTop < margin
        ? Math.max(margin, belowTop)
        : aboveTop;

      setMenuPosition({ top, left });
    }

    positionMenu();
    window.addEventListener("resize", positionMenu);
    window.addEventListener("scroll", positionMenu, true);
    return () => {
      window.removeEventListener("resize", positionMenu);
      window.removeEventListener("scroll", positionMenu, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      {open && createPortal(
        <>
          <button
            className="juhoh-app-switcher-backdrop"
            type="button"
            aria-label={labels.close}
            tabIndex={-1}
            onClick={close}
          />
          <nav
            ref={menuRef}
            className="juhoh-app-switcher-menu"
            id={menuId}
            aria-label={labels.menu}
            style={{
              top: menuPosition?.top ?? 0,
              left: menuPosition?.left ?? 0,
              visibility: menuPosition ? "visible" : "hidden",
            }}
          >
            {destinations.map(({ id, label, href }) => {
              const isCurrent = id === currentApp;

              return (
                <a
                  className={`juhoh-app-switcher-item${isCurrent ? " is-current" : ""}`}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-current={isCurrent ? "page" : undefined}
                  key={id}
                >
                  <img className="juhoh-app-switcher-logo" src={assets[id]} alt="" />
                  <span className={`juhoh-app-switcher-name juhoh-app-switcher-name-${id}`}>
                    {label}
                  </span>
                  {isCurrent && (
                    <span className="juhoh-app-switcher-active-mark" aria-hidden="true" />
                  )}
                  <svg
                    className="juhoh-app-switcher-external-icon"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M6 3h7v7" />
                    <path d="m13 3-7.5 7.5" />
                    <path d="M11 9v4H3V5h4" />
                  </svg>
                </a>
              );
            })}
          </nav>
        </>,
        document.body,
      )}
      <div className="juhoh-app-switcher-root">
        <button
          ref={triggerRef}
          className="juhoh-app-switcher-toggle"
          type="button"
          aria-label={open ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => {
            setOpen((value) => !value);
            if (!open) onOpen?.();
          }}
        >
          <img
            className="juhoh-app-switcher-toggle-image"
            src={assets[currentApp ?? "portfolio"]}
            alt=""
          />
        </button>
        {!open && (
          <span className="juhoh-app-switcher-hint" aria-hidden="true">
            <svg className="juhoh-app-switcher-hint-icon" viewBox="0 0 16 16">
              <path d="m4 10 4-4 4 4" />
            </svg>
            <span>Try my other apps!</span>
          </span>
        )}
      </div>
    </>
  );
}
