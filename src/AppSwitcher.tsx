import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  { id: "portfolio", href: "https://hiltunenjuho.github.io/" },
  { id: "pharmacy", href: "https://hiltunenjuho.github.io/nearest-pharmacy-web/" },
  { id: "knowdium", href: "https://hiltunenjuho.github.io/knowdium/" },
  { id: "shifty", href: "https://shifty-demo.onrender.com/" },
] as const;

export function AppSwitcher({ currentApp, labels, assets, onOpen }: AppSwitcherProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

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
        <button
          className="app-switcher-backdrop"
          type="button"
          aria-label={labels.close}
          tabIndex={-1}
          onClick={close}
        />,
        document.body,
      )}
      <div className="app-switcher">
        <button
          ref={triggerRef}
          className="app-switcher-toggle"
          type="button"
          aria-label={open ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls="app-switcher-menu"
          onClick={() => {
            setOpen((value) => !value);
            if (!open) onOpen?.();
          }}
        >
          <img
            className="app-switcher-toggle-image"
            src={assets[currentApp ?? "portfolio"]}
            alt=""
          />
        </button>
        {!open && (
          <span className="app-switcher-hint" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="m4 10 4-4 4 4" />
            </svg>
            <span>{labels.hint}</span>
          </span>
        )}
        {open && (
          <nav
            className="app-switcher-menu"
            id="app-switcher-menu"
            aria-label={labels.menu}
          >
            {destinations.map(({ id, href }) => (
              <a
                className={`app-switcher-item${id === currentApp ? " is-current" : ""}`}
                href={href}
                aria-current={id === currentApp ? "page" : undefined}
                key={id}
              >
                <img className="app-switcher-logo" src={assets[id]} alt="" />
                {id === "knowdium" ? (
                  <img
                    className="app-switcher-name app-switcher-wordmark"
                    src={assets.knowdiumWordmark}
                    alt={labels.knowdium}
                  />
                ) : (
                  <span className={`app-switcher-name app-switcher-name-${id}`}>
                    {labels[id]}
                  </span>
                )}
              </a>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
