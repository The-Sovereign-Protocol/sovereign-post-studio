import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  Facebook,
  Flame,
  Linkedin,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
  Send,
  Share2,
  Sparkles,
  Star,
  Trophy,
  Wallet,
  X,
} from 'lucide-react';
import {
  POST_TEMPLATES,
  PostTemplate,
  TEMPLATE_CATEGORIES,
  TemplateCategory,
  TemplateLang,
} from './data/templates';

const DEFAULT_PREDICT_BASE = 'https://sovereign-predict.vercel.app';
const DEFAULT_SCREENER_BASE = 'https://sovereign-screener.vercel.app';
const TREASURY_ADDRESS = 'FiS6qMJDStCdmYFA1cAJLyJzyktkknDNLx62sAfNgLLT';

const SCOUT_TROPHIES = [
  { rank: 12, name: 'Junior Scout (Ice)', minPosts: 1, img: './trophies/12-junior-scout-ice.png' },
  { rank: 11, name: 'Junior Scout (Emerald)', minPosts: 3, img: './trophies/11-junior-scout-emerald.png' },
  { rank: 10, name: 'Sovereign Scout Elite', minPosts: 6, img: './trophies/10-sovereign-scout-elite.png' },
  { rank: 9, name: 'Genesis Blink Operative', minPosts: 10, img: './trophies/09-genesis-blink-operative.png' },
  { rank: 8, name: 'Conviction Pulse Runner', minPosts: 15, img: './trophies/08-conviction-pulse-runner.png' },
  { rank: 7, name: 'Alpha Grid Pathfinder', minPosts: 22, img: './trophies/07-alpha-grid-pathfinder.png' },
  { rank: 6, name: 'Neon Syndicate Broker', minPosts: 30, img: './trophies/06-neon-syndicate-broker.png' },
  { rank: 5, name: 'Obsidian Catalyst', minPosts: 40, img: './trophies/05-obsidian-catalyst.png' },
  { rank: 4, name: 'High Oracle Herald', minPosts: 55, img: './trophies/04-high-oracle-herald.png' },
  { rank: 3, name: 'Prime Mindshare Vanguard', minPosts: 75, img: './trophies/03-prime-mindshare-vanguard.png' },
  { rank: 2, name: 'Apex Signal Architect', minPosts: 100, img: './trophies/02-apex-signal-architect.png' },
  { rank: 1, name: 'Grand Sovereign Envoy', minPosts: 125, img: './trophies/01-grand-sovereign-envoy.png' },
];

type LengthFilter = 'ALL' | 'X280' | 'THREADS500' | 'LONG';
type StatusFilter = 'ALL' | 'UNPOSTED' | 'POSTED' | 'STARRED';

function resolveTemplateBody(raw: string, refWallet: string): string {
  const cleanRef = refWallet.trim();
  const refQuery = cleanRef ? `?ref=${encodeURIComponent(cleanRef)}` : '';
  const predictUrl = `${DEFAULT_PREDICT_BASE}/${refQuery}#crowdfund`;
  const architectUrl = cleanRef
    ? `${DEFAULT_PREDICT_BASE}/?amount=5&ref=${encodeURIComponent(cleanRef)}#crowdfund`
    : `${DEFAULT_PREDICT_BASE}/?amount=5#crowdfund`;
  const blinkUrl = cleanRef
    ? `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund?ref=${encodeURIComponent(cleanRef)}`
    : `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund`;
  const dialUrl = `https://dial.to/?action=${encodeURIComponent(`solana-action:${blinkUrl}`)}`;
  const attentionUrl = `${DEFAULT_PREDICT_BASE}/?attention=SOLCAT&score=86&narrative=Meme%20Supercycle&mc=42000#terminal`;

  return raw
    .replaceAll('{PREDICT_URL}', predictUrl)
    .replaceAll('{SCREENER_URL}', DEFAULT_SCREENER_BASE)
    .replaceAll('{BLINK_URL}', blinkUrl)
    .replaceAll('{DIAL_URL}', dialUrl)
    .replaceAll('{ARCHITECT_URL}', architectUrl)
    .replaceAll('{ATTENTION_URL}', attentionUrl)
    .replaceAll('{TREASURY}', TREASURY_ADDRESS);
}

function getShareTargetUrl(target: PostTemplate['shareUrlTarget'], refWallet: string): string {
  const cleanRef = refWallet.trim();
  const refQuery = cleanRef ? `?ref=${encodeURIComponent(cleanRef)}` : '';
  if (target === 'screener') return DEFAULT_SCREENER_BASE;
  if (target === 'blink') {
    return cleanRef
      ? `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund?ref=${encodeURIComponent(cleanRef)}`
      : `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund`;
  }
  if (target === 'dial') {
    const blink = cleanRef
      ? `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund?ref=${encodeURIComponent(cleanRef)}`
      : `${DEFAULT_PREDICT_BASE}/api/actions/crowdfund`;
    return `https://dial.to/?action=${encodeURIComponent(`solana-action:${blink}`)}`;
  }
  if (target === 'architect') {
    return cleanRef
      ? `${DEFAULT_PREDICT_BASE}/?amount=5&ref=${encodeURIComponent(cleanRef)}#crowdfund`
      : `${DEFAULT_PREDICT_BASE}/?amount=5#crowdfund`;
  }
  if (target === 'attention') {
    return `${DEFAULT_PREDICT_BASE}/?attention=SOLCAT&score=86&narrative=Meme%20Supercycle&mc=42000#terminal`;
  }
  return `${DEFAULT_PREDICT_BASE}/${refQuery}#crowdfund`;
}

export default function App() {
  const [refWallet, setRefWallet] = useState<string>(() => {
    try {
      return localStorage.getItem('sps_ref_wallet') || '';
    } catch {
      return '';
    }
  });
  const [category, setCategory] = useState<'ALL' | TemplateCategory>('ALL');
  const [langFilter, setLangFilter] = useState<'ALL' | TemplateLang>('ALL');
  const [lengthFilter, setLengthFilter] = useState<LengthFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [search, setSearch] = useState('');

  const [postedIds, setPostedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sps_posted_ids');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [starredIds, setStarredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sps_starred_ids');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [customTemplates, setCustomTemplates] = useState<PostTemplate[]>(() => {
    try {
      const saved = localStorage.getItem('sps_custom_templates');
      return saved ? (JSON.parse(saved) as PostTemplate[]) : [];
    } catch {
      return [];
    }
  });

  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [walletNotice, setWalletNotice] = useState<string | null>(null);
  const [showTrophies, setShowTrophies] = useState(false);

  // Add custom modal
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<TemplateCategory>('Crowdfund & Blinks');
  const [newLang, setNewLang] = useState<TemplateLang>('EN');
  const [newBody, setNewBody] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('sps_ref_wallet', refWallet);
    } catch {
      // ignore
    }
  }, [refWallet]);

  useEffect(() => {
    try {
      localStorage.setItem('sps_posted_ids', JSON.stringify(postedIds));
    } catch {
      // ignore
    }
  }, [postedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('sps_starred_ids', JSON.stringify(starredIds));
    } catch {
      // ignore
    }
  }, [starredIds]);

  useEffect(() => {
    try {
      localStorage.setItem('sps_custom_templates', JSON.stringify(customTemplates));
    } catch {
      // ignore
    }
  }, [customTemplates]);

  const allTemplates = useMemo(
    () => [...customTemplates, ...POST_TEMPLATES],
    [customTemplates]
  );

  const renderedMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of allTemplates) {
      map.set(t.id, edits[t.id] ?? resolveTemplateBody(t.body, refWallet));
    }
    return map;
  }, [allTemplates, edits, refWallet]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allTemplates.filter((t) => {
      if (category !== 'ALL' && t.category !== category) return false;
      if (langFilter !== 'ALL' && t.lang !== langFilter) return false;

      const text = renderedMap.get(t.id) || '';
      if (lengthFilter === 'X280' && text.length > 280) return false;
      if (lengthFilter === 'THREADS500' && text.length > 500) return false;
      if (lengthFilter === 'LONG' && text.length <= 500) return false;

      const isPosted = postedIds.includes(t.id);
      const isStarred = starredIds.includes(t.id);
      if (statusFilter === 'POSTED' && !isPosted) return false;
      if (statusFilter === 'UNPOSTED' && isPosted) return false;
      if (statusFilter === 'STARRED' && !isStarred) return false;

      if (q) {
        const hay = `${t.title} ${t.category} ${t.tone} ${text}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    allTemplates,
    category,
    langFilter,
    lengthFilter,
    statusFilter,
    search,
    renderedMap,
    postedIds,
    starredIds,
  ]);

  const markPosted = (id: string) => {
    setPostedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const togglePosted = (id: string) => {
    setPostedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleStar = (id: string) => {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  const openShareIntent = (
    platform: 'x' | 'threads' | 'fb' | 'telegram' | 'whatsapp' | 'linkedin',
    tpl: PostTemplate,
    text: string
  ) => {
    markPosted(tpl.id);
    const shareUrl = getShareTargetUrl(tpl.shareUrlTarget, refWallet);
    let url = '';

    if (platform === 'x') {
      url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    } else if (platform === 'threads') {
      url = `https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`;
    } else if (platform === 'fb') {
      url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(text)}`;
    } else if (platform === 'telegram') {
      url = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
    } else if (platform === 'whatsapp') {
      url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    } else {
      url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const item: PostTemplate = {
      id: `custom-${Date.now()}`,
      category: newCategory,
      lang: newLang,
      title: newTitle.trim(),
      tone: 'Custom Post',
      shareUrlTarget: 'predict',
      body: newBody.trim(),
    };
    setCustomTemplates((prev) => [item, ...prev]);
    setNewTitle('');
    setNewBody('');
    setAddOpen(false);
  };

  const handleConnectWallet = async () => {
    setWalletNotice(null);
    const w = window as unknown as {
      phantom?: { solana?: { connect: () => Promise<{ publicKey?: { toBase58?: () => string; toString: () => string } }> } };
      solana?: { connect: () => Promise<{ publicKey?: { toBase58?: () => string; toString: () => string } }> };
      solflare?: { connect: () => Promise<boolean | void>; publicKey?: { toBase58?: () => string; toString: () => string } };
      backpack?: { connect: () => Promise<{ publicKey?: { toBase58?: () => string; toString: () => string } }> };
    };
    const provider = w.phantom?.solana || w.solana || w.backpack;
    try {
      if (provider?.connect) {
        const res = await provider.connect();
        const pk = res?.publicKey?.toBase58?.() || res?.publicKey?.toString?.();
        if (pk) {
          setRefWallet(pk);
          setWalletNotice(`Wallet connected: ${pk.slice(0, 6)}...${pk.slice(-4)} (?ref= active on all ${allTemplates.length} posts)`);
          return;
        }
      }
      if (w.solflare?.connect) {
        await w.solflare.connect();
        const pk = w.solflare.publicKey?.toBase58?.() || w.solflare.publicKey?.toString?.();
        if (pk) {
          setRefWallet(pk);
          setWalletNotice(`Solflare connected: ${pk.slice(0, 6)}...${pk.slice(-4)}`);
          return;
        }
      }
      setWalletNotice('No Solana wallet extension found in this browser — paste your Solana address directly.');
    } catch {
      setWalletNotice('Wallet connection cancelled — you can still paste your Solana address anytime.');
    }
  };

  const xReadyCount = useMemo(
    () => allTemplates.filter((t) => (renderedMap.get(t.id) || '').length <= 280).length,
    [allTemplates, renderedMap]
  );

  const currentTrophy = useMemo(() => {
    const count = postedIds.length;
    return (
      [...SCOUT_TROPHIES].reverse().find((tr) => count >= tr.minPosts) || SCOUT_TROPHIES[0]
    );
  }, [postedIds.length]);

  return (
    <div className="sps-shell">
      {/* Header */}
      <header className="sps-topbar">
        <div className="sps-brand">
          <img src="./images/logo.png" alt="Sovereign Post Studio" className="sps-logo" />
          <div>
            <div className="sps-brand-row">
              <strong>Sovereign Post Studio</strong>
              <span className="sps-pill-tag">{allTemplates.length} READY TEMPLATES</span>
            </div>
            <p>
              1-Click Distribution Engine · Post directly to X, Threads, Facebook, Telegram, WhatsApp &amp; LinkedIn
            </p>
          </div>
        </div>

        <div className="sps-top-actions">
          <button
            type="button"
            className={`sps-nav-btn ${showTrophies ? 'active' : ''}`}
            onClick={() => setShowTrophies((v) => !v)}
          >
            <Trophy size={13} /> Scout Trophies (12)
          </button>
          <a href={DEFAULT_PREDICT_BASE} target="_blank" rel="noreferrer" className="sps-nav-btn">
            <Sparkles size={13} /> Sovereign Predict <ExternalLink size={11} />
          </a>
          <a href={DEFAULT_SCREENER_BASE} target="_blank" rel="noreferrer" className="sps-nav-btn">
            <Flame size={13} /> Sovereign Screener <ExternalLink size={11} />
          </a>
          <button type="button" className="sps-primary-btn" onClick={() => setAddOpen(true)}>
            <Plus size={14} /> Add Custom Post
          </button>
        </div>
      </header>

      {/* Hero Studio Banner */}
      <section className="sps-studio-banner">
        <img
          src="./images/studio-banner.jpg"
          alt="Sovereign Post Studio Broadcast Banner"
          className="sps-banner-bg"
        />
        <div className="sps-banner-overlay">
          <div className="sps-banner-copy">
            <span className="sps-pill-tag">THE SOVEREIGN PROTOCOL · DISTRIBUTION HQ</span>
            <h1>Broadcast Sovereign Predict &amp; Screener Across 6 Networks</h1>
            <p>
              Connect your Solana wallet once to embed on-chain <code>?ref=</code> Memo attribution across all{' '}
              <strong>{allTemplates.length} templates</strong>, track your shipments, and unlock all 12 Scout Trophies.
            </p>
          </div>
          <div className="sps-banner-trophy" onClick={() => setShowTrophies((v) => !v)}>
            <img src={currentTrophy.img} alt={currentTrophy.name} />
            <div>
              <span>Active Scout Rank</span>
              <strong>{currentTrophy.name}</strong>
              <small>{postedIds.length} posts shipped · Click to view 12 ranks</small>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible 12-Tier Referral Trophy Vault */}
      {showTrophies && (
        <section className="sps-trophy-vault">
          <div className="sps-trophy-head">
            <div>
              <h2><Trophy size={16} /> Scout Referral &amp; Distribution Trophy Ladder (12 Ranks)</h2>
              <p>Ship posts with your Solana ?ref= link to climb from Junior Scout to Grand Sovereign Envoy.</p>
            </div>
            <button type="button" className="sps-clear-btn" onClick={() => setShowTrophies(false)}>
              Hide Vault
            </button>
          </div>
          <div className="sps-trophy-grid">
            {[...SCOUT_TROPHIES].reverse().map((tr) => {
              const unlocked = postedIds.length >= tr.minPosts;
              return (
                <div key={tr.rank} className={`sps-trophy-card ${unlocked ? 'unlocked' : ''}`}>
                  <img src={tr.img} alt={tr.name} />
                  <span className="trophy-rank">RANK #{tr.rank}</span>
                  <strong>{tr.name}</strong>
                  <small>{unlocked ? 'UNLOCKED' : `Unlock at ${tr.minPosts} posts`}</small>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* KPI Strip + Global Scout Wallet Injector */}
      <section className="sps-hero-bar">
        <div className="sps-kpis">
          <div className="sps-kpi">
            <span>Total Library</span>
            <strong>{allTemplates.length} Posts</strong>
          </div>
          <div className="sps-kpi">
            <span>X (≤280 Chars)</span>
            <strong className="cyan">{xReadyCount} Ready</strong>
          </div>
          <div className="sps-kpi">
            <span>Shipped / Posted</span>
            <strong className="emerald">{postedIds.length} / {allTemplates.length}</strong>
          </div>
          <div className="sps-kpi">
            <span>Starred Favorites</span>
            <strong className="purple">{starredIds.length}</strong>
          </div>
        </div>

        <div className="sps-wallet-box">
          <div className="sps-wallet-label">
            <Wallet size={14} />
            <span>Global Scout Attribution (`?ref=WALLET`) — auto-injects into all {allTemplates.length} templates:</span>
          </div>
          <div className="sps-wallet-input-row">
            <input
              type="text"
              value={refWallet}
              onChange={(e) => setRefWallet(e.target.value)}
              placeholder="Connect Solana wallet or paste address to embed ?ref= across all 150 posts..."
            />
            <button type="button" className="sps-connect-btn" onClick={handleConnectWallet}>
              <Wallet size={13} /> {refWallet ? 'Switch Wallet' : 'Connect Wallet'}
            </button>
            {refWallet && (
              <button type="button" className="sps-clear-btn" onClick={() => setRefWallet('')}>
                Clear
              </button>
            )}
          </div>
          {walletNotice && <div className="sps-wallet-notice">{walletNotice}</div>}
        </div>
      </section>

      {/* Filters */}
      <section className="sps-filters">
        <div className="sps-cat-strip">
          <button
            type="button"
            className={`sps-cat-pill ${category === 'ALL' ? 'active' : ''}`}
            onClick={() => setCategory('ALL')}
          >
            All Categories ({allTemplates.length})
          </button>
          {TEMPLATE_CATEGORIES.map((cat) => {
            const count = allTemplates.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`sps-cat-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="sps-toolbar">
          <div className="sps-search">
            <Search size={14} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search keywords (e.g. Blink, 5 SOL, LMSR, Attention, BM)..."
            />
          </div>

          <select value={langFilter} onChange={(e) => setLangFilter(e.target.value as 'ALL' | TemplateLang)}>
            <option value="ALL">Language: All (EN + BM)</option>
            <option value="EN">English Only</option>
            <option value="BM">Bahasa Melayu Only</option>
          </select>

          <select value={lengthFilter} onChange={(e) => setLengthFilter(e.target.value as LengthFilter)}>
            <option value="ALL">Length: All Sizes</option>
            <option value="X280">X / Twitter Fit (≤280 chars)</option>
            <option value="THREADS500">Threads Fit (≤500 chars)</option>
            <option value="LONG">Long-form (&gt;500 chars)</option>
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}>
            <option value="ALL">Status: All</option>
            <option value="UNPOSTED">Unposted Queue</option>
            <option value="POSTED">Already Posted</option>
            <option value="STARRED">Starred Only ★</option>
          </select>
        </div>
      </section>

      {/* Results Header */}
      <div className="sps-results-meta">
        <span>
          Showing <strong>{filtered.length}</strong> of {allTemplates.length} templates
        </span>
        {postedIds.length > 0 && (
          <button
            type="button"
            className="sps-reset-btn"
            onClick={() => setPostedIds([])}
          >
            <RotateCcw size={12} /> Reset Posted Counter
          </button>
        )}
      </div>

      {/* Template Grid */}
      <main className="sps-grid">
        {filtered.map((tpl) => {
          const text = renderedMap.get(tpl.id) || '';
          const charLen = text.length;
          const isEditing = editingId === tpl.id;
          const isPosted = postedIds.includes(tpl.id);
          const isStarred = starredIds.includes(tpl.id);
          const isEdited = Boolean(edits[tpl.id]);

          const lengthBadge =
            charLen <= 280
              ? { label: `X Ready · ${charLen}/280`, cls: 'ok' }
              : charLen <= 500
                ? { label: `Threads · ${charLen}/500`, cls: 'mid' }
                : { label: `Long · ${charLen} chars`, cls: 'long' };

          return (
            <article key={tpl.id} className={`sps-card ${isPosted ? 'posted' : ''}`}>
              <div className="sps-card-head">
                <div>
                  <div className="sps-card-tags">
                    <span className="tag-cat">{tpl.category}</span>
                    <span className="tag-lang">{tpl.lang}</span>
                    <span className={`tag-len ${lengthBadge.cls}`}>{lengthBadge.label}</span>
                  </div>
                  <h3>{tpl.title}</h3>
                  <small className="sps-tone">{tpl.tone}</small>
                </div>

                <div className="sps-card-meta-btns">
                  <button
                    type="button"
                    className={`icon-pill ${isStarred ? 'starred' : ''}`}
                    onClick={() => toggleStar(tpl.id)}
                    title="Star template"
                  >
                    <Star size={14} fill={isStarred ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    type="button"
                    className={`icon-pill ${isPosted ? 'done' : ''}`}
                    onClick={() => togglePosted(tpl.id)}
                    title={isPosted ? 'Marked as posted' : 'Mark as posted'}
                  >
                    <CheckCircle2 size={14} />
                  </button>
                  <button
                    type="button"
                    className={`icon-pill ${isEditing ? 'editing' : ''}`}
                    onClick={() => setEditingId(isEditing ? null : tpl.id)}
                    title="Edit text before posting"
                  >
                    <Edit3 size={14} />
                  </button>
                </div>
              </div>

              {isEditing ? (
                <div className="sps-edit-wrap">
                  <textarea
                    rows={7}
                    value={text}
                    onChange={(e) => setEdits((prev) => ({ ...prev, [tpl.id]: e.target.value }))}
                  />
                  <div className="sps-edit-bar">
                    <button
                      type="button"
                      className="sps-mini-btn"
                      onClick={() => {
                        setEdits((prev) => {
                          const next = { ...prev };
                          delete next[tpl.id];
                          return next;
                        });
                        setEditingId(null);
                      }}
                    >
                      <RotateCcw size={12} /> Revert Default
                    </button>
                    <button
                      type="button"
                      className="sps-mini-btn done"
                      onClick={() => setEditingId(null)}
                    >
                      <Check size={12} /> Done Editing
                    </button>
                  </div>
                </div>
              ) : (
                <pre className="sps-body">
                  {text}
                  {isEdited && <span className="edited-badge"> (Edited)</span>}
                </pre>
              )}

              {/* Direct 1-Click Post Buttons */}
              <div className="sps-share-row">
                <button
                  type="button"
                  className="share-btn x"
                  onClick={() => openShareIntent('x', tpl, text)}
                  title="Open X (Twitter) composer with this post"
                >
                  <Share2 size={12} /> Post to X
                </button>
                <button
                  type="button"
                  className="share-btn threads"
                  onClick={() => openShareIntent('threads', tpl, text)}
                  title="Open Threads composer with this post"
                >
                  <MessageCircle size={12} /> Threads
                </button>
                <button
                  type="button"
                  className="share-btn fb"
                  onClick={() => openShareIntent('fb', tpl, text)}
                  title="Share to Facebook"
                >
                  <Facebook size={12} /> Post to FB
                </button>
                <button
                  type="button"
                  className="share-btn tg"
                  onClick={() => openShareIntent('telegram', tpl, text)}
                  title="Send to Telegram channel or chat"
                >
                  <Send size={12} /> Telegram
                </button>
                <button
                  type="button"
                  className="share-btn wa"
                  onClick={() => openShareIntent('whatsapp', tpl, text)}
                  title="Share to WhatsApp"
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  className="share-btn li"
                  onClick={() => openShareIntent('linkedin', tpl, text)}
                  title="Share to LinkedIn"
                >
                  <Linkedin size={12} /> LinkedIn
                </button>
                <button
                  type="button"
                  className={`share-btn copy ${copiedId === tpl.id ? 'copied' : ''}`}
                  onClick={() => handleCopy(tpl.id, text)}
                >
                  {copiedId === tpl.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                </button>
              </div>
            </article>
          );
        })}
      </main>

      {/* Add Custom Template Modal */}
      {addOpen && (
        <div className="sps-modal-backdrop" onClick={() => setAddOpen(false)}>
          <div className="sps-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sps-modal-head">
              <h3>Add Custom Post Template</h3>
              <button type="button" onClick={() => setAddOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCreateCustom} className="sps-modal-form">
              <label>
                <span>Template Title</span>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Weekend Milestone Update"
                />
              </label>
              <div className="sps-modal-row">
                <label>
                  <span>Category</span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TemplateCategory)}
                  >
                    {TEMPLATE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Language</span>
                  <select
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value as TemplateLang)}
                  >
                    <option value="EN">EN</option>
                    <option value="BM">BM</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Post Content (supports {'{PREDICT_URL}'}, {'{SCREENER_URL}'}, {'{BLINK_URL}'})</span>
                <textarea
                  rows={6}
                  required
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Write your post... Use {PREDICT_URL} or {BLINK_URL} for automatic ?ref= injection."
                />
              </label>
              <button type="submit" className="sps-primary-btn full">
                Save Template to Studio
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
