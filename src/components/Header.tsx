'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lang, LANG_LABELS, LANG_NAMES, RTL_LANGS, t, PLAY_STORE_URL } from '@/i18n/translations';

const LANGS: Lang[] = ['en', 'he', 'ar', 'es', 'de', 'fr'];

export default function Header({ lang }: { lang: Lang }) {
  const tr = t(lang);
  const pathname = usePathname();
  const isRTL = RTL_LANGS.includes(lang);
  const [menuOpen, setMenuOpen] = useState(false);

  // Swapping only the locale segment works for the pages that exist under the same
  // path in every language, and breaks on blog posts: each language writes its own
  // post with its own slug, so /en/blog/deep-breathing-posture-improvement/ became
  // /he/blog/deep-breathing-posture-improvement/, which does not exist. Googlebot
  // followed those links and collected 272 dead URLs. There is no post-to-post
  // translation map to consult, so a post falls back to that language's blog index,
  // which is a real page about the same subject.
  function switchLang(newLang: Lang) {
    const segments = pathname.split('/');
    segments[1] = newLang;
    const isBlogPost = segments[2] === 'blog' && Boolean(segments[3]);
    if (isBlogPost) return `/${newLang}/blog/`;
    // The guides exist in English and Hebrew only: the other languages open their home page.
    if (segments[2] === 'guides' && newLang !== 'en' && newLang !== 'he') return `/${newLang}/`;
    return segments.join('/');
  }

  function rememberLang(newLang: Lang) {
    try {
      localStorage.setItem('bellyoff_lang', newLang);
    } catch {
      /* ignore */
    }
  }

  const navLinks = (
    <>
      <Link href={`/${lang}/`} className="hover:text-white transition-colors">{tr.nav_home}</Link>
      <Link href={`/${lang}/how-it-works/`} className="hover:text-white transition-colors">{tr.nav_how}</Link>
      <Link href={`/${lang}/blog/`} className="hover:text-white transition-colors">{tr.nav_blog}</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#0D0F14]/95 backdrop-blur border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href={`/${lang}/`} className="text-lg font-semibold text-white shrink-0">
          Belly<span className="text-[#6C63FF]">Off</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-[#8A8A9A]">
          {navLinks}
        </nav>

        <div className="flex items-center gap-3">
          {/* Desktop lang pills */}
          <div className="hidden sm:flex items-center">
            {LANGS.map((l) => (
              <Link
                key={l}
                href={switchLang(l)}
                onClick={() => rememberLang(l)}
                aria-label={LANG_NAMES[l]}
                aria-current={l === lang ? 'true' : undefined}
                lang={l}
                className="group inline-flex items-center justify-center min-h-[48px] min-w-[44px]"
              >
                <span
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                    l === lang
                      ? 'bg-[#6C63FF] text-white'
                      : 'text-[#8A8A9A] group-hover:text-white group-hover:bg-white/5'
                  }`}
                >
                  {LANG_LABELS[l]}
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile lang select */}
          <select
            aria-label={tr.lang_label}
            className="block sm:hidden min-h-[48px] bg-[#1A1D26] border border-white/10 text-[#8A8A9A] text-xs rounded px-2 py-1.5 focus:outline-none focus:border-[#6C63FF]"
            value={lang}
            onChange={(e) => { rememberLang(e.target.value as Lang); window.location.href = switchLang(e.target.value as Lang); }}
          >
            {LANGS.map((l) => (
              <option key={l} value={l}>{LANG_LABELS[l]}</option>
            ))}
          </select>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex bg-[#6C63FF] hover:bg-[#5A52E0] text-white text-sm px-4 py-2 rounded-full font-medium transition-colors shrink-0"
          >
            {tr.nav_download}
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-12 h-12 rounded text-white hover:bg-white/5 transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          className={`md:hidden border-t border-white/5 bg-[#0D0F14] px-4 py-4 flex flex-col gap-4 text-base text-[#C5C5D0] ${isRTL ? 'text-right' : 'text-left'}`}
          onClick={() => setMenuOpen(false)}
        >
          {navLinks}
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#6C63FF] hover:bg-[#5A52E0] text-white text-sm px-4 py-2.5 rounded-full font-medium transition-colors text-center mt-1"
          >
            {tr.nav_download}
          </a>
        </nav>
      )}
    </header>
  );
}
