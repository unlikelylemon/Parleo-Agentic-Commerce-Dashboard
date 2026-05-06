// Refined shell, bigger sidebar typography, crafted top-bar, breadcrumb→title separation.

const PAGES_V2 = [
  { id: 'overview',    label: 'Overview',           icon: 'layout-grid', kicker: 'Composite' },
  { id: 'readiness',   label: 'Readiness',          icon: 'shield-check', kicker: 'ARS' },
  { id: 'deal',        label: 'Deal Performance',   icon: 'tag', kicker: 'ADPI' },
  { id: 'competitive', label: 'Competitive Intel',  icon: 'crosshair', kicker: 'Always-on' },
  { id: 'soa',         label: 'Share of Algorithm', icon: 'sparkles', kicker: 'Beta' },
  { id: 'scenario',    label: 'Scenario Modeling',  icon: 'shuffle', kicker: 'What-if' },
  { id: 'recs',        label: 'Recommendations',    icon: 'list-checks', kicker: 'Action queue' },
];

const PAGE_META_V2 = {
  overview:    { eyebrow: 'Audit dashboard',  title: 'Overview',           kicker: 'composite snapshot', sub: 'Composite score, deal leakage, the dimension snapshot, and the three highest-impact actions for this period.' },
  readiness:   { eyebrow: 'Audit dashboard',  title: 'Readiness',          kicker: 'ARS deep-dive',      sub: 'Agentic Readiness Score, Agent Infrastructure and Offer Integrity. Both dimensions are crawled, so this view is identical in Observed and Full mode.' },
  deal:        { eyebrow: 'Audit dashboard',  title: 'Deal Performance',   kicker: 'ADPI deep-dive',     sub: 'Agent Deal Performance Index, visibility, pricing, personalization, attribution. The differentiated half of the score.' },
  competitive: { eyebrow: 'Audit dashboard',  title: 'Competitive Intel',  kicker: 'always-on',          sub: 'Net pricing, deal-visibility heatmap, and pricing health vs Ulta, Amazon, and Nordstrom. Crawled, identical in both modes.' },
  soa:         { eyebrow: 'Plan',             title: 'Share of Algorithm', kicker: 'beta',               sub: 'How often AI agents recommend Sephora vs competitors when consumers ask shopping-intent questions.' },
  scenario:    { eyebrow: 'Plan',             title: 'Scenario Modeling',  kicker: 'what-if',            sub: 'Cause → effect → dollar. Each scenario re-scores every affected dimension and translates the move into projected revenue.' },
  recs:        { eyebrow: 'Plan',             title: 'Recommendations',    kicker: 'action queue',       sub: 'Prioritized fixes sequenced by score impact, revenue, and effort. Toggle between queue, roadmap, and effort × impact views.' },
};

function AppShellV2({ page, setPage, mode, setMode, children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '244px 1fr', minHeight: '100vh', background: 'var(--canvas)' }}>
      <SidebarV2 page={page} setPage={setPage}/>
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBarV2 page={page} mode={mode} setMode={setMode}/>
        <main style={{ padding: '32px 40px 80px', maxWidth: 1480, width: '100%' }}>{children}</main>
      </div>
    </div>
  );
}

function SidebarV2({ page, setPage }) {
  return (
    <aside style={{ borderRight: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh' }}>
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', flexDirection:'column', alignItems:'flex-start', gap: 8, marginBottom: 16 }}>
          <img src="assets/parleo-logo.png" alt="Parleo" style={{ height: 26, width:'auto', display:'block' }}/>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Command center</div>
        </div>
        <MerchantSwitcherV2/>
      </div>

      <nav style={{ padding: '14px 10px', flex: 1, display: 'flex', flexDirection: 'column', gap: 1, overflowY:'auto' }}>
        <NavGroupV2>Audit</NavGroupV2>
        {PAGES_V2.slice(0,4).map(p => <NavItemV2 key={p.id} {...p} active={page===p.id} onClick={() => setPage(p.id)}/>)}
        <div style={{ height: 16 }}></div>
        <NavGroupV2>Plan</NavGroupV2>
        {PAGES_V2.slice(4).map(p => <NavItemV2 key={p.id} {...p} active={page===p.id} onClick={() => setPage(p.id)}/>)}

        <div style={{ flex: 1 }}></div>

        <NavGroupV2>Operate</NavGroupV2>
        <NavItemV2 id="conn" label="Connections" icon="plug" subtle/>
        <NavItemV2 id="api"  label="API keys"   icon="key" subtle/>
        <NavItemV2 id="team" label="Team"       icon="users" subtle/>
      </nav>

      <div style={{ borderTop: '1px solid var(--border)', padding: '12px 16px', fontSize: 11, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--visible)', boxShadow:'0 0 0 3px var(--visible-bg)' }}></span>
          All systems normal
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>v3.1.0</span>
      </div>
    </aside>
  );
}

function NavGroupV2({ children }) {
  return <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '4px 12px 8px' }}>{children}</div>;
}

function NavItemV2({ label, icon, kicker, active, onClick, subtle }) {
  const [hover, setHover] = useState(false);
  return (
    <a href="#" onClick={(e) => { e.preventDefault(); onClick && onClick(); }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 11, padding: '8px 12px',
        borderRadius: 8, fontSize: 13, fontWeight: active ? 600 : 500,
        color: subtle ? 'var(--text-muted)' : (active ? 'var(--ink)' : 'var(--text)'),
        background: active ? 'rgba(1,102,255,0.06)' : (hover ? 'rgba(70,69,85,0.04)' : 'transparent'),
        textDecoration: 'none', position: 'relative',
        transition: 'background .15s ease, color .15s ease',
        letterSpacing: '-0.005em',
      }}>
      {active && <span style={{ position:'absolute', left:-10, top:6, bottom:6, width:3, borderRadius:999, background:'var(--accent)' }}></span>}
      <Icon name={icon} size={14} color={subtle ? 'var(--text-faint)' : (active ? 'var(--accent)' : 'var(--text-muted)')}/>
      <span style={{ flex: 1 }}>{label}</span>
      {active && kicker && <span style={{ fontSize:10, color:'var(--accent)', fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase' }}>{kicker}</span>}
    </a>
  );
}

function MerchantSwitcherV2() {
  return (
    <button style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 11, background: '#fff', cursor: 'pointer', textAlign: 'left', width: '100%', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 0 rgba(20,20,40,0.025)', fontFamily: 'inherit' }}>
      <span style={{ width: 30, height: 30, borderRadius: 8, background: '#1A1A1F', color: '#F4F2EF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, letterSpacing: '-0.03em', position:'relative' }}>
        S
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.1, letterSpacing:'-0.01em' }}>Sephora Beauty</div>
        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 3, fontFamily: 'var(--font-mono)' }}>sephora_us · beauty</div>
      </span>
      <Icon name="chevrons-up-down" size={13} color="var(--text-muted)"/>
    </button>
  );
}

function TopBarV2({ page, mode, setMode }) {
  const meta = PAGE_META_V2[page];
  const isObsLockedPage = mode === 'observed' && (page === 'deal' || page === 'overview' || page === 'soa' || page === 'scenario' || page === 'recs');
  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)', padding: '14px 28px 12px', position: 'sticky', top: 0, zIndex: 20, backdropFilter:'saturate(140%) blur(8px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap:'wrap', rowGap: 10 }}>
        <div style={{ minWidth: 0, flex: '1 1 320px', display:'flex', alignItems:'center', gap: 10, fontSize: 12, color: 'var(--text-muted)', flexWrap:'wrap', rowGap: 6 }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:7 }}>
            <span style={{ width:18, height:18, borderRadius:5, background:'#1A1A1F', color:'#F4F2EF', fontSize:9.5, fontWeight:700, display:'inline-flex', alignItems:'center', justifyContent:'center' }}>S</span>
            Sephora Beauty
          </span>
          <Icon name="chevron-right" size={11}/>
          <span>Beauty &amp; Skincare</span>
          <Icon name="chevron-right" size={11}/>
          <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{meta.title}</span>
          <span style={{ marginLeft:14, display:'inline-flex', alignItems:'center', gap:7, fontSize:11.5 }}>
            <span style={{ width:6, height:6, borderRadius:999, background:'var(--visible)', boxShadow:'0 0 0 3px var(--visible-bg)' }}></span>
            <span style={{ color:'var(--text-muted)' }}>Refreshed {DATA.merchant.refreshed}</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none', flexWrap:'wrap', rowGap: 8 }}>
          <FilterPillV2 icon="calendar" label={DATA.merchant.dateRange}/>
          <FilterPillV2 icon="filter" label="All channels"/>
          <ModeToggleV2 mode={mode} setMode={setMode}/>
          <button title="Export" style={iconBtnV2}><Icon name="download" size={13} color="var(--ink)"/></button>
          <button title="Notifications" style={{...iconBtnV2, position:'relative'}}>
            <Icon name="bell" size={13} color="var(--ink)"/>
            <span style={{ position:'absolute', top:5, right:5, width:6, height:6, borderRadius:999, background:'var(--invisible)', boxShadow:'0 0 0 1.5px var(--surface)' }}></span>
          </button>
          <div style={{ width: 30, height: 30, borderRadius: 999, background: 'linear-gradient(135deg, #C99A2E, #E0B65A)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11.5, fontWeight: 700, color: '#fff', letterSpacing:'-0.01em' }}>EC</div>
        </div>
      </div>
    </div>
  );
}

const iconBtnV2 = { width: 34, height: 34, borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border-strong)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', boxShadow: '0 1px 0 rgba(11,18,32,0.04), inset 0 1px 0 rgba(255,255,255,0.6)' };

function FilterPillV2({ icon, label }) {
  const [hover, setHover] = useState(false);
  return (
    <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ height: 34, padding: '0 14px', borderRadius: 999, border: '1px solid var(--border-strong)', background: '#fff', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--ink)', fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 600, letterSpacing:'-0.005em', boxShadow: hover ? '0 2px 6px rgba(11,18,32,0.08), 0 0 0 1px var(--border-strong)' : '0 1px 0 rgba(11,18,32,0.04), inset 0 1px 0 rgba(255,255,255,0.6)', transition:'box-shadow .15s ease' }}>
      <Icon name={icon} size={12} color="var(--text-muted)"/>
      {label}
      <Icon name="chevron-down" size={11} color="var(--text-muted)"/>
    </button>
  );
}

function ModeToggleV2({ mode, setMode }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 0, padding: 3, background: '#fff', borderRadius: 999, border: '1px solid var(--border-strong)', boxShadow: '0 1px 0 rgba(11,18,32,0.04), inset 0 1px 0 rgba(255,255,255,0.6)' }}>
      {[
        { id: 'observed', label: 'Observed', icon: 'eye' },
        { id: 'full',     label: 'Full',     icon: 'zap' },
      ].map(t => (
        <button key={t.id} onClick={() => setMode(t.id)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 7, height: 28, padding: '0 14px',
            borderRadius: 999, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            fontSize: 12.5, fontWeight: 600, letterSpacing: '-0.005em',
            background: mode === t.id ? 'var(--ink)' : 'transparent',
            color: mode === t.id ? '#fff' : 'var(--text-muted)',
            boxShadow: mode === t.id ? '0 1px 2px rgba(11,18,32,0.18), 0 0 0 1px rgba(11,18,32,0.08)' : 'none',
            transition:'all .15s ease',
          }}>
          <Icon name={t.icon} size={11} color={mode === t.id ? '#fff' : 'var(--text-muted)'}/>
          {t.label}
        </button>
      ))}
    </div>
  );
}

window.AppShellV2 = AppShellV2;
window.PAGE_META_V2 = PAGE_META_V2;
