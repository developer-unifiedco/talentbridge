"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "./icon-glyph";
import { sectorId, sectors } from "./sectors";

export function SectorSearch() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(input.current?.value.trim() ?? "");
  }

  const matches = query
    ? sectors.filter(({ name, roles }) =>
        `${name} ${roles}`.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <div
      className="sector-search"
      onKeyDown={(event) => {
        if (event.key === "Escape" && query) {
          setQuery("");
          input.current?.focus();
        }
      }}
    >
      <form role="search" aria-label="Recruitment sectors" action="#industries" onSubmit={search}>
        <label className="search-label">
          Search roles or sectors
          <input
            ref={input}
            name="role"
            type="search"
            autoComplete="off"
            placeholder="e.g. nurses…"
            onChange={() => setQuery("")}
          />
        </label>
        <button type="submit" className="button primary">Search</button>
      </form>
      <div className={query ? "search-results" : "sr-only"}>
        <p role="status">
          {query && (matches.length
            ? `${matches.length} matching ${matches.length === 1 ? "sector" : "sectors"}`
            : "No matching sectors. Try another role or browse the directory below.")}
        </p>
        {matches.length > 0 && (
          <ul>
            {matches.map(({ name }) => (
              <li key={name}>
                <a href={`#${sectorId(name)}`} onClick={() => setQuery("")}>
                  {name} <Icon name="arrow-up-right" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
