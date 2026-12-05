"use client";

import { BrandLogo } from "./brand-logo";
import { Icon } from "./icon-glyph";
import { useState, useRef, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";

const audiences = [
  {
    name: "Job seekers",
    links: [
      ["Current vacancies", "jobs"],
      ["Workplaces", "workplaces"],
      ["CV guide by sector", "categories"],
      ["Interview preparation", "interview"],
      ["Application guide", "apply"],
    ],
  },
  {
    name: "Recruiters",
    links: [
      ["Recruitment services", "services"],
      ["Recruitment sectors", "industries"],
      ["Example staffing brief", "staffing-brief"],
      ["Request staff", "hire"],
    ],
  },
];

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
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [mobile]);

  return (
    <header
      className="header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobile && !audience) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <a
          className="brand"
          aria-label="Talent Bridge for Consulting home"
          href="#home"
          onClick={close}
        >
          <BrandLogo />
        </a>
        <button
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
          <b aria-hidden="true" className="chevron" />
        </button>
        <nav
          id="main-nav"
          className={mobile ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          <div className="nav-links">
            <a href="#about" onClick={close}>
              About
            </a>
            <a href="#services" onClick={close}>
              Services
            </a>
            {audiences.map((group) => (
              <div className="nav-group" key={group.name}>
                <Popover
                  open={audience === group.name}
                  onOpenChange={(open) =>
                    setAudience((current) =>
                      open ? group.name : current === group.name ? "" : current,
                    )
                  }
                >
                  <PopoverTrigger className="nav-trigger">
                    {group.name}
                    <b className="chevron" aria-hidden="true" />
                  </PopoverTrigger>
                  <PopoverContent
                    className="nav-panel"
                    align="start"
                    sideOffset={8}
                  >
                    <PopoverTitle className="sr-only">
                      {group.name}
                    </PopoverTitle>
                    {group.links.map(([label, id]) => (
                      <a key={id} href={"#" + id} onClick={close}>
                        {label}
                        <Icon name="arrow-up-right" />
                      </a>
                    ))}
                  </PopoverContent>
                </Popover>
              </div>
            ))}
          </div>
          <a className="contact-link" href="#contact" onClick={close}>
            Contact us <Icon name="arrow-up-right" />
          </a>
        </nav>
      </div>
    </header>
  );
}
