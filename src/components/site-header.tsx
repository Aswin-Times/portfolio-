"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUp, ArrowUpRight, Command, ExternalLink, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { navigation, profile } from "@/content/profile";

type Shortcut = { label: string; hint: string; href?: string; external?: boolean; action?: () => void };
const darkQuery = "(prefers-color-scheme: dark)";

export function SiteHeader() {
  const pathname = usePathname();
  const onWork = pathname.startsWith("/work");
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(0);
  const [dark, setDark] = useState(false);
  const [projectShortcuts, setProjectShortcuts] = useState<Shortcut[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("aswin-theme", next); } catch {}
    setDark(next === "dark");
  }, []);

  const openPalette = useCallback(() => {
    if (dialog.current?.open) return;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setSelection(0);
    dialog.current?.showModal();
    field.current?.focus();
    void import("@/content/shortcuts").then(({ workShortcuts }) => setProjectShortcuts(workShortcuts));
  }, []);

  useEffect(() => {
    const media = window.matchMedia(darkQuery);
    const update = () => setDark(getComputedStyle(document.documentElement).colorScheme === "dark");
    const keyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }
      if (event.key === "Escape" && !dialog.current?.open) {
        setMenuOpen(false);
        if (document.getElementById("mobile-nav")?.contains(document.activeElement)) menuButton.current?.focus();
      }
    };
    const initial = requestAnimationFrame(update);
    media.addEventListener("change", update);
    window.addEventListener("keydown", keyDown);
    return () => {
      cancelAnimationFrame(initial);
      media.removeEventListener("change", update);
      window.removeEventListener("keydown", keyDown);
    };
  }, [openPalette]);

  useEffect(() => {
    if (onWork) return;
    const update = () => {
      const sections = navigation.map(item => document.getElementById(item.id)).filter(item => item !== null);
      const current = sections.sort((a, b) => b.offsetTop - a.offsetTop).find(section => section.getBoundingClientRect().top <= 155);
      setActive(current?.id ?? "");
    };
    const initial = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onWork]);

  const shortcuts: Shortcut[] = [
    ...navigation.map(item => ({ label: item.label, hint: "Section", href: "/#" + item.id })),
    ...projectShortcuts,
    { label: "GitHub", hint: "External", href: profile.github, external: true },
    ...(profile.resume ? [{ label: "Resume", hint: "Document", href: profile.resume, external: true }] : []),
    { label: dark ? "Switch to light theme" : "Switch to dark theme", hint: "Appearance", action: toggleTheme },
  ];
  const normalized = query.trim().toLowerCase();
  const visible = shortcuts.filter(item => (item.label + " " + item.hint).toLowerCase().includes(normalized));
  const current = Math.min(selection, Math.max(0, visible.length - 1));

  function run(item: Shortcut) {
    dialog.current?.close();
    setMenuOpen(false);
    if (item.action) item.action();
    if (item.href) {
      if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
      else window.location.assign(item.href);
    }
  }

  function move(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!visible.length) return;
      const next = (current + (event.key === "ArrowDown" ? 1 : -1) + visible.length) % visible.length;
      setSelection(next);
      document.getElementById("command-option-" + next)?.scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter" && visible[current]) {
      event.preventDefault();
      run(visible[current]);
    }
  }

  const renderNav = (mobile: boolean) => navigation.map(item => {
    const isActive = (onWork ? "work" : active) === item.id;
    return <Link key={item.id} href={"/#" + item.id} prefetch={false} aria-current={isActive ? "location" : undefined} onClick={mobile ? () => setMenuOpen(false) : undefined}>{item.label}</Link>;
  });

  return (
    <header className="site-header">
      <div className="site-nav shell">
        <Link className="brand" href="/" prefetch={false} aria-label="Aswin R home" onClick={() => setMenuOpen(false)}>
          <Image src="/mark.svg" alt="" width={39} height={39} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Primary">{renderNav(false)}</nav>
        <div className="nav-actions">
          <button className="command-trigger" type="button" onClick={openPalette} aria-label="Open command palette">
            <Command size={15} aria-hidden="true" /><span>K</span>
          </button>
          <button className="icon-button theme-trigger" type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            <Moon className="moon-icon" size={18} aria-hidden="true" /><Sun className="sun-icon" size={18} aria-hidden="true" />
          </button>
          <button ref={menuButton} className="icon-button mobile-trigger" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav className="mobile-nav shell" id="mobile-nav" aria-label="Mobile" hidden={!menuOpen}>{renderNav(true)}</nav>
      <dialog className="command-dialog" ref={dialog} aria-label="Command palette" onClose={() => opener.current?.focus()} onClick={event => {
        if (event.target === event.currentTarget) {
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.current?.close();
        }
      }}>
        <div className="command-input">
          <Search size={20} aria-hidden="true" />
          <input ref={field} value={query} onChange={event => { setQuery(event.target.value); setSelection(0); }} onKeyDown={move} placeholder="Search sections or projects" aria-label="Search sections or projects" role="combobox" aria-autocomplete="list" aria-controls="command-results" aria-expanded="true" aria-activedescendant={visible.length ? "command-option-" + current : undefined} autoComplete="off" />
          <button className="icon-button" type="button" onClick={() => dialog.current?.close()} aria-label="Close command palette"><X size={17} /></button>
        </div>
        <div className="command-results" id="command-results" role="listbox" aria-label="Commands">
          {visible.map((item, index) => (
            <div className="command-option" key={item.label} id={"command-option-" + index} role="option" aria-selected={current === index} onMouseMove={() => setSelection(index)} onMouseDown={event => event.preventDefault()} onClick={() => run(item)}>
              <span>{item.label}</span><span className="command-hint">{item.hint} {item.external ? <ExternalLink size={13} /> : <ArrowUpRight size={13} />}</span>
            </div>
          ))}
        </div>
        {!visible.length && <p className="command-empty" role="status">No matching commands.</p>}
        <p className="command-help"><ArrowUp size={14} /><ArrowDown size={14} /> Navigate <span>↵ Open</span><span>Esc Close</span></p>
      </dialog>
    </header>
  );
}
