"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

// A project link can request a section before the homepage has mounted.
let pendingSection: string | undefined;

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  if (id === "home") window.scrollTo({ top: 0 });
  else target.scrollIntoView();
}

export function useSectionNavigation() {
  const pathname = usePathname();
  useEffect(() => {
    function followSection() {
      const hash = window.location.hash.slice(1);
      const id = pendingSection ?? hash;
      pendingSection = undefined;
      if (!id || !document.getElementById(id)) return;
      if (hash) {
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
      }
      scrollToSection(id);
    }
    followSection();
    window.addEventListener("hashchange", followSection);
    return () => window.removeEventListener("hashchange", followSection);
  }, [pathname]);
}

type Props = Omit<ComponentProps<"a">, "href"> & {
  section: string;
  local?: boolean;
};

export default function SectionLink({ section, local, ...props }: Props) {
  const pathname = usePathname();
  const href = local ? pathname : "/";
  return (
    <Link
      {...props}
      href={href}
      scroll={false}
      onNavigate={(event) => {
        if (pathname !== href) {
          pendingSection = section;
          return;
        }
        event.preventDefault();
        scrollToSection(section);
      }}
    />
  );
}
