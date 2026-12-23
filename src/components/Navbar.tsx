import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E6E8F0]'
          : 'bg-white border-b border-[#F0F1F6]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="font-display text-[17px] font-bold tracking-tight text-[#0F1E3D] whitespace-nowrap shrink-0 hover:text-[#5B4FCF] transition-colors"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#0F1E3D]'
                    : 'text-[#5E6B85] hover:text-[#0F1E3D]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#5B4FCF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvDownloadName}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="xl:hidden p-2.5 rounded-lg text-[#0F1E3D] hover:bg-[#F2F0FA] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E6E8F0] px-5 sm:px-8 py-4 shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 mb-4"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2.5 px-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#5B4FCF] bg-[#F2F0FA]'
                      : 'text-[#3E4C66] hover:text-[#0F1E3D] hover:bg-[#F8F7FC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvDownloadName}
            onClick={() => setMenuOpen(false)}
            className="sm:hidden w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#0F1E3D] hover:bg-[#5B4FCF] rounded-lg transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
