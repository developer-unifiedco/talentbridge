"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover";
import { BrandLogo } from "./brand-logo";
import { callLink, contactEmail, contactPhone } from "./company-contact";
import { Icon } from "./icon-glyph";
import { audiences } from "./recruitment";

export function Navigation() {
  const [mobile, setMobile] = useState(false);
  const [audience, setAudience] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  function close() {
    setAudience("");
    setMobile(false);
  }

  useEffect(() => {
    if (!mobile) return;

    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }

    const desktop = window.matchMedia("(min-width: 901px)");
    document.addEventListener("pointerdown", dismiss);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      desktop.removeEventListener("change", close);
    };
  }, [mobile]);

  return (
    <header
      className="header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented && mobile && !audience) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <span>Doha, Qatar</span>
          <div className="utility-links">
            <a className="utility-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href={callLink}><Icon name="phone" /> {contactPhone}</a>
          </div>
        </div>
      </div>
      <div className="wrap header-inner">
        <a className="brand" aria-label="Talent Bridge for Consulting home" href="#home" onClick={close}>
          <BrandLogo />
        </a>
        <button
          type="button"
          className="mobile-toggle"
          ref={toggle}
          aria-expanded={mobile}
          aria-controls="main-nav"
          onClick={() => {
            setMobile(!mobile);
            setAudience("");
          }}
        >
          {mobile ? "Close" : "Menu"}
          <span aria-hidden="true" className="chevron" />
        </button>
        <nav id="main-nav" className={mobile ? "nav open" : "nav"} aria-label="Main navigation">
          <div className="nav-links">
            {audiences.map((group) => (
              <div className="nav-group" key={group.name}>
                <Popover
                  open={audience === group.name}
                  openOnHover={!mobile}
                  delay={120}
                  closeDelay={180}
                  onOpenChange={(open) =>
                    setAudience((current) =>
                      open ? group.name : current === group.name ? "" : current,
                    )
                  }
                >
                  <PopoverTrigger className="nav-trigger">
                    {group.name}
                    <span className="chevron" aria-hidden="true" />
                  </PopoverTrigger>
                  <PopoverContent className="nav-panel" inline>
                    <PopoverTitle className="sr-only">{group.name}</PopoverTitle>
                    <div className="nav-panel-groups">
                      {group.groups.map(({ title, links }) => (
                        <div key={title} className="nav-panel-group">
                          <p>{title}</p>
                          <ul>
                            {links.map(({ label, href }) => (
                              <li key={href}><a href={href} onClick={close}>{label}</a></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link className="nav-panel-feature" href={group.featured.href} onClick={close}>
                      {group.featured.label} <Icon name="arrow-right" />
                    </Link>
                  </PopoverContent>
                </Popover>
              </div>
            ))}
            <a href="#services" onClick={close}>Services</a>
            <a href="#industries" onClick={close}>Industries</a>
            <a href="#about" onClick={close}>About</a>
          </div>
          <a className="button primary" href="#contact" onClick={close}>Contact us <Icon name="arrow-up-right" /></a>
        </nav>
      </div>
    </header>
  );
}
