import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import type { Project } from "../types";
import { CAN_PLAY, hasPage } from "../lib/projects";
import { Arrow, Icon, Squiggle } from "./Icons";
import { Cover } from "./Cover";
import type { Demo } from "./DemoPage";
import { scrollToTarget } from "../lib/motion";

interface Props {
  projects: Project[];
  visible: number[];
  filter: string;
  setFilter: (value: string) => void;
  query: string;
  setQuery: (value: string) => void;
  onOpen: (index: number) => void;
  onTry: (demo: Demo) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}

const PREVIEW = 6;

/** Three projects pinned up like prints, each with a paper label. Opens the project. */
function Featured({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (i: number) => void;
}) {
  const picks = projects.slice(0, 3);
  return (
    <div className="collage">
      {picks.map((p, i) => (
        <button
          key={p.title + i}
          type="button"
          className={`print print--${i + 1}`}
          onClick={() => onOpen(i)}
          aria-label={`Open ${p.title}`}
        >
          <Cover
            title={p.title}
            category={p.category}
            cover={p.cover}
            slot={i}
          />
          <span className="tag tag--name">{p.title}</span>
          <span className="tag tag--cat">{p.category}</span>
        </button>
      ))}
    </div>
  );
}

function Tile({
  item,
  index,
  order,
  onOpen,
  onTry,
}: {
  item: Project;
  index: number;
  order: number;
  onOpen: (i: number) => void;
  onTry: (demo: Demo) => void;
}) {
  return (
    <article
      className="tile"
      style={{ "--delay": `${(order % 3) * 70}ms` } as CSSProperties}
    >
      <button
        type="button"
        className="tile-media"
        onClick={() => onOpen(index)}
        aria-label={`Open ${item.title}`}
      >
        <Cover
          title={item.title}
          category={item.category}
          cover={item.cover}
          slot={order}
        />
      </button>
      <div className="tile-caption">
        <div>
          <p className="label tile-cat">{item.category}</p>
          <h3 className="tile-title">
            <button type="button" onClick={() => onOpen(index)}>
              {item.title}
            </button>
          </h3>
        </div>
        <div className="tile-links">
          {item.demo && (
            <button
              type="button"
              className="tile-link"
              title="Try it"
              aria-label={`Try it: ${item.title}`}
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                onTry({ item, x: box.x + box.width / 2, y: box.y + box.height / 2 });
              }}
            >
              <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor" aria-hidden="true">
                <path d="M5 2.8v10.4L13.2 8z" />
              </svg>
            </button>
          )}
          {item.githubLink && (
            <a
              href={item.githubLink}
              target="_blank"
              rel="noopener"
              className="tile-link"
              aria-label={`${item.title} on GitHub`}
            >
              <Icon name="github" size={16} />
            </a>
          )}
          {hasPage(item) && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener"
              className="tile-link"
              aria-label={`Open the ${item.title} page in a new tab`}
            >
              <svg
                viewBox="0 0 16 16"
                width={14}
                height={14}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M4 12 12 4M5.5 4H12v6.5" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work({
  projects,
  visible,
  filter,
  setFilter,
  query,
  setQuery,
  onOpen,
  onTry,
  searchRef,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) =>
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1),
    );
    const playable = projects.filter((p) => p.demo).length;
    return [
      ["all", projects.length] as const,
      ...(playable ? [[CAN_PLAY, playable] as const] : []),
      ...counts.entries(),
    ];
  }, [projects]);

  // "/" focuses search from anywhere on the page.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        event.key !== "/" ||
        target.closest("input, textarea, select") ||
        document.querySelector(".modal.open")
      )
        return;
      event.preventDefault();
      searchRef.current?.focus({ preventScroll: true });
      searchRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchRef]);

  const filtered = filter !== "all" || !!query;
  const collapsed = !expanded && !filtered && visible.length > PREVIEW;
  const shown = collapsed ? visible.slice(0, PREVIEW) : visible;
  const kinds = categories.slice(1, 5).map(([c]) => c.toLowerCase());

  const reset = () => {
    setQuery("");
    setFilter("all");
    searchRef.current?.focus();
  };

  return (
    <section className="work" id="work">
      <div className="work-feature glow">
        <svg
          className="wave wave--top"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 60V20C300 50 620 54 900 30s400-34 540-10v40z" />
        </svg>
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <p className="label label--box reveal">Selected work</p>
            <h2 className="section-title section-title--italic split">
              Projects, experiments and ideas
            </h2>
            <Squiggle className="feature-squiggle" />
            <p className="feature-text reveal">
              {projects.length} projects so far, in {kinds.join(", ")} and more.
              Pick one to read what it does and see the code.
            </p>
            <a href="#allWork" className="btn btn--ink reveal">
              Browse every project <Arrow />
            </a>
          </div>
          <Featured projects={projects} onOpen={onOpen} />
        </div>
        <svg
          className="wave wave--bottom"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0v34c280-30 560-30 840-6s420 30 600 6V0z" />
        </svg>
      </div>

      <div className="wrap all-work" id="allWork">
        <div className="work-controls reveal">
          <div
            className="filter-pills"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map(([category, count]) => (
              <button
                key={category}
                type="button"
                className="pill"
                aria-pressed={category === filter}
                onClick={() => setFilter(category)}
              >
                {category === "all" ? "All" : category}{" "}
                <span className="pill-count">{count}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <span className="label">Search</span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setQuery("")}
              placeholder="PyTorch, CNN, RAG"
              aria-keyshortcuts="/"
            />
          </label>
        </div>
        <p className="work-status" role="status" aria-live="polite">
          {filtered
            ? `Showing ${visible.length} of ${projects.length} projects.`
            : ""}
          {filtered && visible.length > 0 && (
            <button type="button" className="text-link" onClick={reset}>
              Clear the filter
            </button>
          )}
        </p>

        {visible.length === 0 ? (
          <div className="work-empty">
            <p>
              No project matches{query ? ` “${query}”` : ""}
              {filter !== "all" ? ` in ${filter}` : ""}.
            </p>
            <button type="button" className="btn btn--ink" onClick={reset}>
              Show every project
            </button>
          </div>
        ) : (
          <div className="work-grid" key={filter}>
            {shown.map((index, order) => (
              <Tile
                key={projects[index].title + index}
                item={projects[index]}
                index={index}
                order={order}
                onOpen={onOpen}
                onTry={onTry}
              />
            ))}
          </div>
        )}

        {collapsed && (
          <div className="work-more">
            <button
              type="button"
              className="btn btn--sand"
              onClick={() => setExpanded(true)}
            >
              See all {visible.length} projects <Arrow />
            </button>
          </div>
        )}
        {expanded && !filtered && visible.length > PREVIEW && (
          <div className="work-more">
            <button
              type="button"
              className="btn btn--sand"
              onClick={() => {
                setExpanded(false);
                scrollToTarget("#allWork");
              }}
            >
              Show fewer projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
