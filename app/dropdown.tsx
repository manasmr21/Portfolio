"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Icon } from "./systems/icons";
import "./dropdown.css";

type DropdownProps = {
  label: string;
  items: string[];
  value: number;
  change: (index: number) => void;
};

export default function Dropdown({
  label,
  items,
  value,
  change,
}: DropdownProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;

  function select(index: number) {
    setActive(null);
    if (index !== value) change(index);
  }

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    function position() {
      const menu = list.current;
      if (!menu || !root.current) return;
      const rect = root.current.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 12;
      const above =
        rect.top - (document.querySelector("header")?.offsetHeight ?? 0) - 12;
      const flip = below < menu.scrollHeight && above > below;
      menu.classList.toggle("above", flip);
      menu.style.maxHeight = Math.max(88, flip ? above : below) + "px";
    }
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
    };
  }, [open]);

  useLayoutEffect(() => {
    const menu = list.current;
    if (!menu || active === null) return;
    const item = menu.children[active] as HTMLElement;
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    else if (
      item.offsetTop + item.offsetHeight >
      menu.scrollTop + menu.clientHeight
    )
      menu.scrollTop = item.offsetTop + item.offsetHeight - menu.clientHeight;
  }, [active]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === "Escape" && open) {
      setActive(null);
    } else if (key === "Enter" || key === " ") {
      if (open) select(active);
      else setActive(value);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const delta = key === "ArrowDown" ? 1 : -1;
      setActive(
        open ? Math.max(0, Math.min(items.length - 1, active + delta)) : value,
      );
    } else if (key === "Home" || key === "End") {
      setActive(key === "Home" ? 0 : items.length - 1);
    } else if (key.length === 1) {
      const time = Date.now();
      const text =
        (open && time - search.current.time < 650 ? search.current.text : "") +
        key.toLowerCase();
      search.current = { text, time };
      const match = items.findIndex((item) =>
        item.toLowerCase().startsWith(text),
      );
      if (match >= 0) setActive(match);
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div className="dropdown" ref={root}>
      <button
        type="button"
        className="dropdown-trigger"
        role="combobox"
        aria-label={label}
        aria-controls={id}
        aria-expanded={open}
        aria-activedescendant={open ? id + "-" + active : undefined}
        onClick={() => setActive(open ? null : value)}
        onBlur={() => setActive(null)}
        onKeyDown={handleKey}
      >
        <span>{items[value]}</span>
        <span className="dropdown-arrow">
          <Icon name="down" size={18} />
        </span>
      </button>
      <ul
        id={id}
        role="listbox"
        aria-label={label}
        className="dropdown-list"
        hidden={!open}
        ref={list}
        onMouseDown={(event) => event.preventDefault()}
      >
        {items.map((item, i) => (
          <li
            role="option"
            id={id + "-" + i}
            key={item}
            aria-selected={value === i}
            data-active={active === i}
            onClick={() => select(i)}
          >
            {item}
            {value === i && <Icon name="check" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
