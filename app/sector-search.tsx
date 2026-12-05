"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./icon-glyph";

import { sectorId, sectors } from "./sectors";

export function SectorSearch() {
  const [query, setQuery] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(
      new FormData(event.currentTarget).get("role") ?? "",
    ).trim();
    setQuery(value);
    if (!value) window.location.hash = "industries";
  }

  const matches = query
    ? sectors.filter(({ name, roles }) =>
        (name + " " + roles).toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <div className="sector-search">
      <form
        role="search"
        aria-label="Recruitment sectors"
        action="#industries"
        onSubmit={search}
      >
        <label className="sr-only" htmlFor="role-search">
          Search roles or sectors
        </label>
        <input
          id="role-search"
          name="role"
          type="search"
          autoComplete="off"
          placeholder="Search roles or sectors…"
          onChange={() => setQuery("")}
        />
        <button type="submit" className="button primary">
          Find a sector <Icon name="arrow-right" />
        </button>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {query && (
          <div className="search-results">
            <p>
              {matches.length ? "Matching sectors" : "No matching sectors."}
            </p>
            {matches.map(({ name }) => (
              <a href={"#" + sectorId(name)} key={name}>
                {name} <Icon name="arrow-up-right" />
              </a>
            ))}
            {!matches.length && (
              <a href="#industries">
                Browse all sectors <Icon name="arrow-right" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
