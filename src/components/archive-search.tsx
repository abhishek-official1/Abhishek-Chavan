"use client";

import { Search } from "lucide-react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

const changeEvent = "portfolio-archive-change";

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(changeEvent, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(changeEvent, notify);
  };
}

export function useArchiveParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  return new URLSearchParams(search);
}

export function updateArchiveParams(updates: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [name, value] of Object.entries(updates)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(changeEvent));
}

export function matchesArchiveQuery(query: string, fields: readonly string[]) {
  const searchable = fields.join(" ").toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every((word) => searchable.includes(word));
}

export function ArchiveSearch({
  label,
  placeholder,
  query,
  onQueryChange,
  result,
  onClear,
  children,
}: {
  label: string;
  placeholder: string;
  query: string;
  onQueryChange: (query: string) => void;
  result: string;
  onClear?: () => void;
  children?: ReactNode;
}) {
  const searchInput = useRef<HTMLInputElement>(null);

  return (
    <>
      <div className="archive-controls">
        <label className="archive-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">{label}</span>
          <input
            ref={searchInput}
            name="q"
            type="search"
            autoComplete="off"
            placeholder={placeholder}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
        {children}
      </div>
      <div className="archive-feedback">
        <p className="meta" role="status">{result}</p>
        {onClear && (
          <button className="text-link" type="button" onClick={() => {
            onClear();
            searchInput.current?.focus();
          }}>
            Clear filters
          </button>
        )}
      </div>
    </>
  );
}
