import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Command,
  Copy,
  Menu,
  Square,
  Play,
  X,
  CodeXml,
  Download,
  Globe2,
  Laptop,
  Languages,
  LockKeyhole,
  MousePointer2,
  RefreshCw,
  ShieldCheck,
  TimerReset,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { copy, type Language } from './copy';
import { checksumUrl, dmgSHA256, downloadUrl, githubUrl, releaseTag, releaseUrl } from './release';

const featureIcons = [MousePointer2, Command, TimerReset, Laptop, Languages, Globe2];
const privacyIcons = [ShieldCheck, LockKeyhole, RefreshCw];
const issueUrl = `${githubUrl}/issues/new/choose`;
const fazierUrl = 'https://fazier.com/launches/statusperch';
const sections = ['how', 'privacy', 'features', 'download'];
const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

function MenuBarDemo({ compact = false, action }: {
  compact?: boolean;
  action?: { label: string; toggle: () => void };
}) {
  const Chevron = compact ? ChevronRight : ChevronLeft;
  const icon = <Chevron size={17} strokeWidth={2.4} />;
  return (
    <div className={`menu-demo ${compact ? 'is-compact' : ''}`} aria-hidden={!action}>
      <div className="demo-dots">
        {!compact && (
          <>
            <span className="demo-dot amber" />
            <span className="demo-square" />
            <span className="demo-triangle" />
          </>
        )}
      </div>
      <span className="demo-divider" />
      {action ? (
        <button type="button" aria-label={action.label} aria-expanded={!compact}
          onClick={action.toggle}>{icon}</button>
      ) : icon}
      <span className="demo-clock" aria-hidden="true">09:41</span>
    </div>
  );
}

function initialLanguage(): Language {
  try {
    return window.localStorage.getItem('statusperch-language') === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

function Navigation({ language }: { language: Language }) {
  const t = copy[language];
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia('(min-width: 901px)');
    const close = () => setOpen(false);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    wide.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label={t.navLabel} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button type="button" className="nav-toggle" ref={toggle}
        aria-label={t.menu} aria-expanded={open} aria-controls="site-menu"
        onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <ul id="site-menu" className={open ? 'open' : undefined}>
        {t.nav.map((item, index) => (
          <li key={sections[index]}>
            <a href={`#${sections[index]}`} onClick={() => setOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function StaticDemo({ language }: { language: Language }) {
  const [compact, setCompact] = useState(false);
  const label = compact ? copy[language].showDemo : copy[language].hideDemo;
  return (
    <div className="motion-static">
      <MenuBarDemo compact={compact} action={{ label, toggle: () => setCompact(!compact) }} />
      <span aria-hidden="true">{label}</span>
    </div>
  );
}

function Walkthrough({ language }: { language: Language }) {
  const t = copy[language];
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stopIfReduced = () => { if (reduced.matches) setPlaying(false); };
    reduced.addEventListener('change', stopIfReduced);
    return () => reduced.removeEventListener('change', stopIfReduced);
  }, []);
  return (
    <section className="motion-showcase section-shell" id="how" aria-labelledby="how-title">
      <div className="motion-showcase-copy">
        <p className="eyebrow"><span />{t.howEyebrow}</p>
        <h2 id="how-title">{t.howTitle}</h2>
        <ol className="steps" role="list">
          {t.howSteps.map(([title, body]) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </div>
      <div className="demo-figure">
        <div className="motion-showcase-frame">
          {playing
            ? <img className="motion-animation" src={asset('statusperch-menu-bar-demo.gif')}
                loading="lazy" alt={t.motionAlt} width="960" height="540" />
            : <StaticDemo language={language} />}
        </div>
        <button type="button" className="demo-toggle" onClick={() => setPlaying(!playing)}>
          {playing ? <Square size={13} fill="currentColor" /> : <Play size={15} />}{playing ? t.stop : t.play}
        </button>
        <p>{t.howNote}</p>
      </div>
    </section>
  );
}

function Checksum({ language }: { language: Language }) {
  const t = copy[language];
  const [result, setResult] = useState<'copied' | 'manual' | null>(null);
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 4000);
    return () => window.clearTimeout(timer);
  }, [result]);
  async function copyChecksum() {
    try {
      await navigator.clipboard.writeText(dmgSHA256);
      setResult('copied');
    } catch {
      setResult('manual');
    }
  }
  return (
    <div className="checksum">
      <a href={checksumUrl}>SHA256SUMS</a>
      <code>{dmgSHA256}</code>
      <button type="button" onClick={copyChecksum}><Copy size={15} />{t.copy}</button>
      <span role="status">{result && t[result]}</span>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const t = copy[language];
  const manualRoot = `${githubUrl}/blob/${releaseTag}/docs/user-manual/${language === 'zh' ? 'zh-Hans' : 'en'}`;

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : 'en';
  }, [language]);

  const toggleLanguage = () => {
    const next = language === 'en' ? 'zh' : 'en';
    setLanguage(next);
    try {
      window.localStorage.setItem('statusperch-language', next);
    } catch {
      // Restricted storage should only disable remembering the choice.
    }
  };

  return (
    <div className={`site-page ${language === 'zh' ? 'is-zh' : 'is-en'}`}>
      <a className="skip-link" href="#content">{t.skip}</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={t.homeLabel}>
          <img src={asset('statusperch-icon.png')} alt="" width="512" height="512" />
          <span>StatusPerch</span>
        </a>
        <Navigation language={language} />
        <button
          className="language-button"
          type="button"
          onClick={toggleLanguage}
          aria-label={t.languageLabel}
        >
          <Languages size={16} />
          {t.lang}
        </button>
      </header>

      <main id="content" tabIndex={-1}>
        <section className="hero section-shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span />{t.eyebrow}</p>
            <h1>{t.titleA}<br /><em>{t.titleB}</em></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href={downloadUrl}>
                <Download size={18} />{t.download} {releaseTag}
              </a>
              <a className="button secondary" href={githubUrl} target="_blank" rel="noreferrer">
                <CodeXml size={18} />{t.github}
              </a>
            </div>
            <p className="signing-note">{t.signing} <a href="#install">{t.instructions}</a></p>
            <ul className="spec-list" role="list">
              {t.specs.map((spec) => <li key={spec}><Check size={15} />{spec}</li>)}
              <li><a href="#updates"><RefreshCw size={15} aria-hidden="true" />{t.updateLink}</a></li>
            </ul>
          </div>

          <div className="hero-visual" role="img" aria-label={t.heroVisualLabel}>
            <div className="visual-glow" />
            <div className="mac-window">
              <div className="window-top">
                <div className="traffic-lights"><i /><i /><i /></div>
                <span>Mac</span>
              </div>
              <div className="visual-stage">
                <div className="demo-row">
                  <span>{t.before}</span><MenuBarDemo />
                </div>
                <div className="transition-arrow"><ArrowRight size={20} /></div>
                <div className="demo-row emphasis">
                  <span>{t.after}</span><MenuBarDemo compact />
                </div>
                <p>{t.heroNote}</p>
              </div>
            </div>
            <div className="floating-icon">
              <img src={asset('statusperch-icon.png')} alt="" width="512" height="512" />
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label={t.principlesLabel}>
          <div><ShieldCheck size={20} /><span>{t.principles[0]}</span></div>
          <div><RefreshCw size={20} /><span>{t.principles[1]}</span></div>
          <div><Globe2 size={20} /><span>{t.principles[2]}</span></div>
        </section>

        <Walkthrough language={language} />

        <section className="privacy-section" id="privacy">
          <div className="section-shell privacy-layout">
            <div className="privacy-copy">
              <p className="eyebrow light"><span />{t.privacyEyebrow}</p>
              <h2>{t.privacyTitle}</h2>
              <p>{t.privacyIntro}</p>
            </div>
            <div className="privacy-grid">
              {t.privacyCards.map(([title, body], index) => {
                const Icon = privacyIcons[index];
                return <article key={title}><Icon /><div><h3>{title}</h3><p>{body}</p></div></article>;
              })}
            </div>
          </div>
        </section>

        <section className="content-section section-shell" id="features">
          <div className="section-heading centered">
            <p className="eyebrow"><span />{t.featureEyebrow}</p>
            <h2>{t.featureTitle}</h2>
          </div>
          <div className="feature-grid">
            {t.features.map(([title, body], index) => {
              const Icon = featureIcons[index];
              return <article key={title}><div className="feature-icon"><Icon /></div><h3>{title}</h3><p>{body}</p></article>;
            })}
          </div>
        </section>

        <section className="download-section section-shell" id="download">
          <div className="download-card">
            <div className="download-main">
              <img src={asset('statusperch-icon.png')} alt="StatusPerch" width="512" height="512" />
              <div>
                <p className="eyebrow light"><span />{t.downloadEyebrow}</p>
                <h2>{t.downloadTitle}</h2>
                <p>{t.downloadIntro}</p>
                <div className="download-actions">
                  <a className="button white" href={downloadUrl}><Download size={18} />{t.download} {releaseTag}</a>
                  <a className="text-link" href={releaseUrl} target="_blank" rel="noreferrer">
                    {t.releaseNotes} <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
            <div className="download-meta" id="install">
              <div><h3>{t.installTitle}</h3><p>{t.installBody}</p>
                <a href={`${manualRoot}/1-installation.md`} target="_blank" rel="noreferrer">{t.more} <ArrowRight size={15} /></a>
              </div>
              <div><h3>{t.gatekeeperTitle}</h3><p>{t.signing} {t.gatekeeperBody}</p></div>
              <div className="update-info" id="updates">
                <h3><RefreshCw size={18} aria-hidden="true" />{t.updateTitle}</h3>
                <p>{t.updateBody}</p>
                <a href={`${manualRoot}/3-settings.md`} target="_blank" rel="noreferrer">{t.updateGuide} <ArrowRight size={15} /></a>
              </div>
              <Checksum language={language} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="brand">
          <img src={asset('statusperch-icon.png')} alt="" width="512" height="512" />
          <span>StatusPerch</span>
        </div>
        <p>{t.footer}</p>
        <div className="footer-links">
          <a href={githubUrl} target="_blank" rel="noreferrer">{t.footerLinks[0]}</a>
          <a href={`${githubUrl}/releases`} target="_blank" rel="noreferrer">{t.footerLinks[1]}</a>
          <a href="#privacy">{t.footerLinks[2]}</a>
          <a href={issueUrl} target="_blank" rel="noreferrer">{t.footerLinks[3]}</a>
          <a className="fazier-badge" href={fazierUrl} target="_blank" rel="noreferrer" aria-label="Launched on Fazier">
            <img loading="lazy" src="https://fazier.com/api/v1/public/badges/launch_badges.svg?badge_type=launched&theme=neutral" alt="Launched on Fazier" width="130" height="30" />
          </a>
        </div>
      </footer>
    </div>
  );
}
