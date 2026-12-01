'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { github, linkedin, site } from '@/lib/site';

const navItems = [
  { label: 'Work', href: '/#projects', sectionId: 'projects' },
  { label: 'Experience', href: '/#experience', sectionId: 'experience' },
  { label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
] as const;

const professionalProfiles = [github, linkedin];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname.startsWith('/projects/') ? 'projects' : null);
      return;
    }

    if (!('IntersectionObserver' in window)) return;

    const sectionIds = navItems.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        const current = sectionIds.find((id) => visibleIds.has(id)) ?? null;
        setActiveSection(current);
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`print-hidden sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-line bg-bg/85 shadow-card supports-[backdrop-filter]:bg-bg/75'
          : 'border-line/60 bg-bg/75 supports-[backdrop-filter]:bg-bg/65'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-fg" onClick={close}>
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full bg-fg font-mono text-xs font-bold text-bg transition-[background-color,color,transform] duration-200 group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-fg"
          >
            DA
          </span>
          <span translate="no">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-[background-color,color] duration-200 ${
                  isActive ? 'bg-surface-2 text-fg' : 'text-muted hover:bg-surface-2/70 hover:text-fg'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {professionalProfiles.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.name} on ${profile.label} (opens in new tab)`}
              className="hidden h-11 w-11 items-center justify-center rounded-full text-muted transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-surface-2 hover:text-fg active:scale-95 sm:inline-flex"
            >
              <SocialIcon id={profile.id} className="h-[18px] w-[18px]" />
            </a>
          ))}
          <ThemeToggle />
          <Link href="/resume" className={buttonClasses('primary', 'ml-1 hidden !min-h-10 !px-4 md:inline-flex')}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            Résumé
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition-[background-color,transform] duration-200 hover:bg-surface-2 active:scale-95 md:hidden"
          >
            <Menu
              className={`h-5 w-5 transition-[transform,opacity] duration-200 ease-out ${
                open ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
              aria-hidden="true"
            />
            <X
              className={`absolute h-5 w-5 transition-[transform,opacity] duration-200 ease-out ${
                open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div
        id={panelId}
        aria-hidden={!open}
        inert={!open || undefined}
        className={`grid overflow-hidden bg-bg transition-[grid-template-rows,opacity,border-color] duration-200 ease-out md:hidden ${
          open ? 'grid-rows-[1fr] border-t border-line opacity-100' : 'pointer-events-none grid-rows-[0fr] border-t border-transparent opacity-0'
        }`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="mx-auto flex max-w-page flex-col px-5 py-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={close}
                  className={`rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                    isActive ? 'bg-surface-2 text-fg' : 'text-fg hover:bg-surface-2'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-4">
              {professionalProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses('secondary')}
                >
                  <SocialIcon id={profile.id} className="h-4 w-4" />
                  {profile.label}
                </a>
              ))}
              <Link href="/resume" onClick={close} className={buttonClasses('primary', 'col-span-2')}>
                <FileText className="h-4 w-4" aria-hidden="true" />
                Résumé
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
