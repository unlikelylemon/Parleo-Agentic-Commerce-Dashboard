// V2, refined primitives with animations, layered shadows, crafted detail.
const { useState, useEffect, useMemo, useRef } = React;

// ---- Animation hooks ----
function useAnimatedNumber(target, duration = 1100, deps = []) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (target == null) return;
    let raf, start;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, ...deps]);
  return v;
}

const ICON_PATHS_V2 = {
  'layout-grid':   '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  'shield-check':  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  'tag':           '<path d="M20.59 13.41 13.41 20.59a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"/>',
  'crosshair':     '<circle cx="12" cy="12" r="9"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
  'sparkles':      '<path d="M12 3 14 9l6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/>',
  'shuffle':       '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  'list-checks':   '<path d="M3 5h2l1 1 2-2"/><path d="M3 12h2l1 1 2-2"/><path d="M3 19h2l1 1 2-2"/><line x1="11" y1="5" x2="21" y2="5"/><line x1="11" y1="12" x2="21" y2="12"/><line x1="11" y1="19" x2="21" y2="19"/>',
  'plug':          '<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v5"/>',
  'key':           '<circle cx="8" cy="15" r="4"/><path d="M10.85 12.15 21 2"/><path d="m18 5 3 3"/><path d="m15 8 3 3"/>',
  'users':         '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13A4 4 0 0 1 16 11"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-down':  '<path d="m6 9 6 6 6-6"/>',
  'chevrons-up-down':'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  'arrow-right':   '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  'arrow-up-right':'<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
  'arrow-up':      '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  'arrow-down':    '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
  'check':         '<polyline points="20 6 9 17 4 12"/>',
  'x':             '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'lock':          '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'calendar':      '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  'filter':        '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  'eye':           '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  'zap':           '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  'download':      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  'bell':          '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  'alert-triangle':'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  'info':          '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  'terminal':      '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  'trending-up':   '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  'trending-down': '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
  'circle-dot':    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  'bolt':          '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  'target':        '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'flag':          '<path d="M4 22V4l8 4 8-4v12l-8 4-8-4z"/>',
  'circle':        '<circle cx="12" cy="12" r="10"/>',
  'minus':         '<line x1="5" y1="12" x2="19" y2="12"/>',
};

function Icon({ name, size = 14, style = {}, color }) {
  const path = ICON_PATHS_V2[name] || '';
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color || 'currentColor'} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', display: 'inline-block', ...style }} dangerouslySetInnerHTML={{ __html: path }}/>
  );
}

function StatusDot({ status, size = 8, pulse }) {
  const c = { visible: 'var(--visible)', partial: 'var(--partial)', invisible: 'var(--invisible)', locked: 'var(--text-faint)' };
  const color = c[status] || c.locked;
  return (
    <span style={{ position: 'relative', width: size, height: size, flex: 'none', display: 'inline-block' }}>
      {pulse && <span style={{ position:'absolute', inset:-3, borderRadius:999, background:color, opacity:0.18, animation:'p-pulse 2s ease-out infinite' }}></span>}
      <span style={{ position:'relative', width: size, height: size, borderRadius: 999, background: color, display:'inline-block' }}></span>
    </span>
  );
}

function StatusChip({ status, label, size = 'md' }) {
  const map = {
    visible:   { bg: 'var(--visible-bg)',   ink: 'var(--visible-ink)',   dot: 'var(--visible)',   label: label || 'Visible' },
    partial:   { bg: 'var(--partial-bg)',   ink: 'var(--partial-ink)',   dot: 'var(--partial)',   label: label || 'Partial' },
    invisible: { bg: 'var(--invisible-bg)', ink: 'var(--invisible-ink)', dot: 'var(--invisible)', label: label || 'Invisible' },
    locked:    { bg: 'var(--canvas-soft)',  ink: 'var(--text-muted)',    dot: 'var(--text-faint)', label: label || 'Locked' },
  };
  const m = map[status] || map.locked;
  const s = size === 'sm' ? { p:'2px 8px', f:10.5 } : { p:'4px 10px', f:11.5 };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: s.p, borderRadius: 999, background: m.bg, color: m.ink, fontSize: s.f, fontWeight: 600, letterSpacing: '0.005em', whiteSpace: 'nowrap', border:'1px solid rgba(0,0,0,0.04)' }}>
      <span style={{ width: 5, height: 5, borderRadius: 999, background: m.dot, boxShadow:`0 0 0 2px ${m.bg}` }}></span>
      {m.label}
    </span>
  );
}

function TagChip({ children, tone = 'neutral' }) {
  const t = {
    neutral:  { bg: 'var(--canvas-soft)', ink: 'var(--text-muted)' },
    crawled:  { bg: 'var(--canvas-soft)', ink: 'var(--text-muted)' },
    merchant: { bg: 'var(--accent-tint)',   ink: 'var(--accent-ink)'  },
    blue:     { bg: 'var(--accent-tint)',   ink: 'var(--accent-ink)'  },
    dark:     { bg: 'var(--ink)',         ink: '#F4F2EF'          },
  };
  const m = t[tone] || t.neutral;
  return <span style={{ display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 9px', borderRadius: 5, background: m.bg, color: m.ink, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{children}</span>;
}

function Card({ children, style = {}, padding = 22, selected = false, hoverable = false, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <div {...rest}
      onMouseEnter={hoverable ? () => setHover(true) : undefined}
      onMouseLeave={hoverable ? () => setHover(false) : undefined}
      style={{
        background: selected ? 'linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 60%)' : 'var(--surface)',
        border: selected ? '1px solid var(--accent)' : '1px solid var(--border)',
        borderRadius: 14,
        padding,
        boxShadow: selected
          ? '0 0 0 4px rgba(1,102,255,0.08), 0 1px 0 rgba(20,20,40,0.04), 0 6px 20px -10px rgba(20,20,40,0.10)'
          : (hoverable && hover
              ? '0 1px 0 rgba(20,20,40,0.04), 0 12px 28px -16px rgba(20,20,40,0.18)'
              : '0 1px 0 rgba(20,20,40,0.03), 0 1px 2px rgba(20,20,40,0.04)'),
        transition: 'box-shadow .25s ease, transform .25s ease',
        transform: hoverable && hover ? 'translateY(-1px)' : 'none',
        ...style,
      }}>{children}</div>
  );
}

function CardHead({ eyebrow, title, right, sub, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 14, ...style }}>
      <div>
        {eyebrow && <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{eyebrow}</div>}
        {title && <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: eyebrow ? 6 : 0 }}>{title}</div>}
        {sub && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.45 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function Delta({ value, tone, sub, icon }) {
  const isNeg = String(value).startsWith('-') || String(value).startsWith('−') || String(value).startsWith('↓') || String(value).startsWith('↘');
  const t = tone || (isNeg ? 'invisible' : 'visible');
  const color = t === 'invisible' ? 'var(--invisible-ink)' : t === 'partial' ? 'var(--partial-ink)' : 'var(--visible-ink)';
  const bg = t === 'invisible' ? 'var(--invisible-bg)' : t === 'partial' ? 'var(--partial-bg)' : 'var(--visible-bg)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color, fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ display:'inline-flex', alignItems:'center', gap:3, padding:'2px 7px', borderRadius:6, background:bg }}>
        {icon !== false && <Icon name={isNeg ? 'arrow-down' : 'arrow-up'} size={10} color={color}/>}
        {value}
      </span>
      {sub && <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize:11.5 }}>{sub}</span>}
    </span>
  );
}

function gradeOf(score) {
  if (score >= 90) return 'A';
  if (score >= 85) return 'A−';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B−';
  if (score >= 65) return 'C+';
  if (score >= 60) return 'C';
  if (score >= 55) return 'C−';
  if (score >= 50) return 'D+';
  if (score >= 45) return 'D';
  if (score >= 40) return 'D−';
  return 'F';
}
function gradeTone(score) {
  if (score >= 75) return 'visible';
  if (score >= 55) return 'partial';
  return 'invisible';
}

function ScoreBar({ value, max = 100, height = 6, tone, showTrack = true, animate = true }) {
  const t = tone || gradeTone(value);
  const c = t === 'invisible' ? 'var(--invisible)' : t === 'partial' ? 'var(--partial)' : t === 'blue' ? 'var(--accent)' : 'var(--visible)';
  const v = useAnimatedNumber(animate ? value : null, 900);
  const display = animate ? v : value;
  return (
    <div style={{ position: 'relative', height, background: showTrack ? 'rgba(70,69,85,0.06)' : 'transparent', borderRadius: 999, overflow: 'hidden' }}>
      <div style={{ width: `${(display / max) * 100}%`, height: '100%', background: c, borderRadius: 999, transition: animate ? 'none' : 'width .8s ease' }}></div>
    </div>
  );
}

function ScoreRing({ score, max = 100, size = 120, stroke = 8, label, tone, showGrade = false }) {
  const r = (size / 2) - stroke;
  const C = 2 * Math.PI * r;
  const t = tone || gradeTone(score);
  const c = t === 'invisible' ? 'var(--invisible)' : t === 'partial' ? 'var(--partial)' : t === 'blue' ? 'var(--accent)' : 'var(--visible)';
  const animated = useAnimatedNumber(score, 1300);
  const dash = C * (animated / max);
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg viewBox={`0 0 ${size} ${size}`} style={{ width: size, height: size, transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(70,69,85,0.08)" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={c} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${dash} ${C}`} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: size * 0.34, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{Math.round(animated)}</div>
        {label && <div style={{ fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, marginTop: 4 }}>{label}</div>}
      </div>
    </div>
  );
}

// ── BIG HERO GAUGE: half-arc with tick marks, benchmark indicators, animated needle.
function HeroGauge({ score, industryAvg, topQuartile, grade, delta, deltaSub, height = 300 }) {
  const W = 560, H = height;
  const cx = W/2, cy = H - 36;
  const r = 200;
  const animated = useAnimatedNumber(score, 1500);
  // angle: t=0 → 180° (left), t=100 → 0° (right). Map upper half: y = cy + r*sin(angle) where sin is negative.
  const ang = (t) => Math.PI - (t/100) * Math.PI;  // π → 0
  const pt = (t, R = r) => ({ x: cx + R * Math.cos(ang(t)), y: cy - R * Math.sin(ang(t)) });
  const arc = (start, end, R = r) => {
    const p1 = pt(start, R), p2 = pt(end, R);
    return `M ${p1.x} ${p1.y} A ${R} ${R} 0 0 1 ${p2.x} ${p2.y}`;
  };
  const needleAngle = ang(animated);
  const needleEnd = { x: cx + (r-30) * Math.cos(needleAngle), y: cy - (r-30) * Math.sin(needleAngle) };
  const tone = gradeTone(score);
  const arcColor = tone === 'invisible' ? 'var(--invisible)' : tone === 'partial' ? 'var(--partial)' : 'var(--visible)';

  // tick marks every 5 (outside arc)
  const ticks = [];
  for (let i = 0; i <= 100; i += 5) {
    const a = ang(i);
    const r1 = r + 10, r2 = r + (i % 25 === 0 ? 20 : 14);
    ticks.push({ x1: cx + r1*Math.cos(a), y1: cy - r1*Math.sin(a), x2: cx + r2*Math.cos(a), y2: cy - r2*Math.sin(a), major: i % 25 === 0, val: i });
  }

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block', overflow:'visible' }}>
        {/* tick marks */}
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.major ? 'var(--text-faint)' : 'var(--border-strong)'} strokeWidth={t.major ? 1.5 : 1} strokeLinecap="round"/>
        ))}
        {[0, 25, 50, 75, 100].map(i => {
          const p = pt(i, r + 38);
          return <text key={i} x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)" fontWeight="500">{i}</text>;
        })}

        {/* track */}
        <path d={arc(0, 100)} fill="none" stroke="var(--canvas-soft)" strokeWidth="16" strokeLinecap="round"/>
        {/* progress */}
        <path d={arc(0, Math.max(0.5, animated))} fill="none" stroke={arcColor} strokeWidth="16" strokeLinecap="round"/>

        {/* benchmark markers */}
        {[
          { v: industryAvg, label: 'INDUSTRY ' + industryAvg, ink: 'var(--text-muted)' },
          { v: topQuartile, label: 'TOP 25% ' + topQuartile, ink: 'var(--ink)' },
        ].map((b, i) => {
          const inner = pt(b.v, r - 14), outer = pt(b.v, r + 30), labelP = pt(b.v, r + 56);
          return (
            <g key={i}>
              <line x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke={b.ink} strokeWidth="1.5" strokeDasharray="3 3"/>
              <circle cx={outer.x} cy={outer.y} r="3.5" fill={b.ink}/>
              <text x={labelP.x} y={labelP.y + 3} textAnchor="middle" fontSize="9.5" fill={b.ink} fontWeight="700" letterSpacing="0.08em">{b.label}</text>
            </g>
          );
        })}

        {/* needle */}
        <line x1={cx} y1={cy} x2={needleEnd.x} y2={needleEnd.y} stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx={cx} cy={cy} r="10" fill="var(--ink)"/>
        <circle cx={cx} cy={cy} r="4.5" fill="var(--surface)"/>
      </svg>

      {/* center score below the arc top, above the pivot */}
      <div style={{ position:'absolute', left: 0, right: 0, bottom: 60, display:'flex', flexDirection:'column', alignItems:'center', pointerEvents:'none' }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom: 4 }}>Composite</div>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing:'-0.045em', color:'var(--ink)', lineHeight: 0.95, fontVariantNumeric:'tabular-nums' }}>{Math.round(animated)}</div>
        <div style={{ display:'flex', alignItems:'center', gap: 8, marginTop: 8 }}>
          <span style={{ display:'inline-flex', alignItems:'center', height: 22, padding:'0 9px', borderRadius:5, background: tone === 'visible' ? 'var(--visible-bg)' : tone === 'partial' ? 'var(--partial-bg)' : 'var(--invisible-bg)', color: tone === 'visible' ? 'var(--visible-ink)' : tone === 'partial' ? 'var(--partial-ink)' : 'var(--invisible-ink)', fontSize: 12, fontWeight: 700, letterSpacing:'0' }}>{grade}</span>
          <Delta value={delta} sub={deltaSub}/>
        </div>
      </div>
    </div>
  );
}

function Sparkline({ points, width = 200, height = 44, color = 'var(--accent)', fill = true, showDots = false, showLast = false }) {
  const max = Math.max(...points), min = Math.min(...points);
  const range = (max - min) || 1;
  const step = width / (points.length - 1);
  const yOf = (p) => height - ((p - min) / range) * (height - 8) - 4;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${i*step} ${yOf(p)}`).join(' ');
  const fillPath = `${path} L ${width} ${height} L 0 ${height} Z`;
  const id = useMemo(() => 'spark-' + Math.random().toString(36).slice(2,8), []);
  const lastX = (points.length-1)*step, lastY = yOf(points[points.length-1]);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: '100%', height, display: 'block', overflow:'visible' }}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {fill && <path d={fillPath} fill={`url(#${id})`} stroke="none"/>}
      <path d={path} fill="none" stroke={color} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round"/>
      {showDots && points.map((p, i) => <circle key={i} cx={i*step} cy={yOf(p)} r="2" fill={color}/>)}
      {showLast && <>
        <circle cx={lastX} cy={lastY} r="6" fill={color} opacity="0.18"/>
        <circle cx={lastX} cy={lastY} r="3" fill={color}/>
      </>}
    </svg>
  );
}

function GradePill({ grade, tone, size = 'md' }) {
  const t = tone || 'visible';
  const c = t === 'invisible' ? { bg: 'var(--invisible-bg)', ink: 'var(--invisible-ink)' }
        : t === 'partial' ? { bg: 'var(--partial-bg)', ink: 'var(--partial-ink)' }
        : { bg: 'var(--visible-bg)', ink: 'var(--visible-ink)' };
  const s = size === 'lg' ? { h:30, p:'0 12px', f:15 } : size === 'sm' ? { h:20, p:'0 7px', f:11 } : { h:24, p:'0 10px', f:13 };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 32, height: s.h, padding: s.p, borderRadius: 6, background: c.bg, color: c.ink, fontSize: s.f, fontWeight: 700, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' }}>{grade}</span>
  );
}

function PageTitle({ eyebrow, title, sub, kicker, right, accent }) {
  return (
    <div style={{ marginBottom: 28, paddingBottom: 22, borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {eyebrow && <div style={{ display:'inline-flex', alignItems:'center', gap: 8, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-ink)', marginBottom: 14 }}>
            <span style={{ width: 22, height: 1, background: 'var(--accent)' }}></span>
            {eyebrow}
          </div>}
          <div style={{ display:'flex', alignItems:'baseline', gap: 14, flexWrap:'wrap' }}>
            <h1 style={{ fontWeight: 600, fontSize: 36, letterSpacing:'-0.022em', color:'var(--ink)', margin: 0, lineHeight: 1.1 }}>{title}</h1>
            {kicker && <span style={{ fontWeight: 500, fontSize: 14, color:'var(--text-muted)', letterSpacing:'0.04em', textTransform:'uppercase', padding:'4px 10px', borderRadius:6, background:'var(--canvas-soft)', border:'1px solid var(--border)' }}>{kicker}</span>}
          </div>
          {sub && <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '10px 0 0', maxWidth: 760, lineHeight: 1.55 }}>{sub}</p>}
        </div>
        {right}
      </div>
    </div>
  );
}

function Section({ eyebrow, title, sub, right, children, style = {} }) {
  return (
    <section style={{ marginBottom: 36, ...style }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {eyebrow && <div style={{ display:'inline-flex', alignItems:'center', gap: 8, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)' }}></span>
            {eyebrow}
          </div>}
          {title && <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.018em', color: 'var(--ink)', margin: 0, lineHeight: 1.15 }}>{title}</h3>}
          {sub && <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 6, maxWidth: 760, lineHeight: 1.5 }}>{sub}</div>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

function LockOverlay({ title, body, cta, onCta, dimensionName, footnote }) {
  return (
    <div style={{ position: 'relative', border: '1px dashed var(--border-strong)', background: 'linear-gradient(180deg, var(--canvas-soft) 0%, var(--surface) 100%)', borderRadius: 14, padding: 28, overflow:'hidden' }}>
      <div aria-hidden style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(70,69,85,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(70,69,85,0.04) 1px, transparent 1px)', backgroundSize:'24px 24px', opacity:0.5, pointerEvents:'none' }}></div>
      <div style={{ position:'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', boxShadow:'0 1px 2px rgba(20,20,40,0.04)' }}>
            <Icon name="lock" size={14}/>
          </div>
          <TagChip tone="merchant">Merchant integration required</TagChip>
          {dimensionName && <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{dimensionName}</span>}
        </div>
        {title && <div style={{ fontSize: 22, fontWeight:400, color: 'var(--ink)', marginBottom: 12, letterSpacing: '-0.01em', maxWidth: 640, lineHeight: 1.2 }}>{title}</div>}
        {Array.isArray(body) ? body.map((p, i) => <p key={i} style={{ fontSize: 14, color: 'var(--text)', margin: '0 0 10px', lineHeight: 1.55, maxWidth: 640 }}>{p}</p>)
                            : body && <p style={{ fontSize: 14, color: 'var(--text)', margin: 0, lineHeight: 1.55, maxWidth: 640 }}>{body}</p>}
        {cta && (
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12, flexWrap:'wrap' }}>
            <button onClick={onCta} style={{ height: 38, padding: '0 18px', borderRadius: 999, background: 'var(--ink)', color: '#F4F2EF', border: 'none', fontSize: 13, fontWeight: 500, fontFamily: 'inherit', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              {cta} <Icon name="arrow-right" size={13}/>
            </button>
            {footnote && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{footnote}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function MetricRow({ metric, value, score, status, note }) {
  const tone = gradeTone(score);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 56px 130px 120px', gap: 18, alignItems: 'center', padding: '16px 22px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.35, letterSpacing:'-0.005em' }}>{metric}</div>
      <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.45 }}>{value}{note && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5, lineHeight: 1.45 }}>{note}</div>}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)', textAlign: 'right', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>{score}</div>
      <ScoreBar value={score} tone={tone} height={6}/>
      <div><StatusChip status={status}/></div>
    </div>
  );
}

// ── Product thumbnail tile (custom SVG, no copyrighted logos)
function ProductTile({ name, brand, kind, color, size = 44 }) {
  // kind: 'bottle' | 'jar' | 'tube' | 'spray' | 'box' | 'flask'
  const sw = size, sh = size;
  const cx = sw/2;
  const palette = {
    'drunk-elephant': '#E7B6A8',  // peachy
    'rare-beauty':    '#D2A4B7',  // rose
    'tatcha':         '#3A4A6B',  // ink blue
    'ordinary':       '#E8E5DE',  // off-white
    'tilbury':        '#1A1A1F',  // black
    'olaplex':        '#F2A93B',  // orange
    'dyson':          '#9C7DD8',  // violet
    'ysl':            '#1A1A1F',  // black
    'rouge':          '#B5292A',  // red
    'plain':          '#C8C4BD',
  };
  const c = palette[color] || palette['plain'];
  const accent = c === palette['ordinary'] ? '#1E1E2E' : '#FFFFFF';
  let shape;
  if (kind === 'jar') {
    shape = (
      <g>
        <rect x={cx-15} y={sh-32} width="30" height="22" rx="3" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-13} y={sh-36} width="26" height="6" rx="2" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-9} y={sh-26} width="18" height="3" fill={accent} opacity="0.8"/>
      </g>
    );
  } else if (kind === 'tube') {
    shape = (
      <g>
        <rect x={cx-7} y={sh-36} width="14" height="30" rx="2" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-5} y={sh-9} width="10" height="3" fill="#666"/>
        <rect x={cx-5} y={sh-26} width="10" height="3" fill={accent} opacity="0.8"/>
      </g>
    );
  } else if (kind === 'spray') {
    shape = (
      <g>
        <rect x={cx-10} y={sh-30} width="20" height="22" rx="2" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-5} y={sh-37} width="10" height="9" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-7} y={sh-22} width="14" height="3" fill={accent} opacity="0.8"/>
      </g>
    );
  } else if (kind === 'box') {
    shape = (
      <g>
        <rect x={cx-14} y={sh-32} width="28" height="24" rx="1" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-10} y={sh-22} width="20" height="4" fill={accent} opacity="0.8"/>
      </g>
    );
  } else if (kind === 'flask') {
    // wide tool shape (Dyson Airwrap-ish silhouette)
    shape = (
      <g>
        <rect x={cx-4} y={sh-32} width="8" height="22" rx="3" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-9} y={sh-35} width="18" height="6" rx="2" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-3} y={sh-10} width="6" height="3" fill="#666"/>
      </g>
    );
  } else {
    // bottle (default)
    shape = (
      <g>
        <rect x={cx-9} y={sh-30} width="18" height="22" rx="3" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-5} y={sh-36} width="10" height="7" fill={c} stroke="rgba(0,0,0,0.12)"/>
        <rect x={cx-7} y={sh-23} width="14" height="3" fill={accent} opacity="0.85"/>
        <rect x={cx-7} y={sh-18} width="10" height="2" fill={accent} opacity="0.5"/>
      </g>
    );
  }
  return (
    <div style={{ width: sw, height: sh, borderRadius: 10, background: 'linear-gradient(180deg, #FAFAF7 0%, #EFEDE7 100%)', border: '1px solid var(--border)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', flex: 'none', overflow:'hidden', position:'relative' }}>
      <svg viewBox={`0 0 ${sw} ${sh}`} width={sw} height={sh}>{shape}</svg>
    </div>
  );
}

// ── Animated counter for big metrics
function Counter({ value, format, fontSize = 64, color = 'var(--ink)' }) {
  // value can be number or string with prefix/suffix; we just animate numeric core
  const num = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^\d.-]/g, ''));
  const animated = useAnimatedNumber(num, 1300);
  const formatted = format ? format(animated) : Math.round(animated).toString();
  return <span style={{ fontSize, fontWeight: 700, color, letterSpacing:'-0.04em', lineHeight: 1, fontVariantNumeric:'tabular-nums', display:'inline-block' }}>{formatted}</span>;
}

// ── Brand mark (1-letter monogram in a colored square, no copyrighted logo)
function BrandMark({ letter, color = '#1E1E2E', size = 18 }) {
  return <span style={{ width: size, height: size, borderRadius: 4, background: color, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55, fontWeight: 700, letterSpacing: '-0.04em', flex: 'none' }}>{letter}</span>;
}

Object.assign(window, { Icon, StatusDot, StatusChip, TagChip, Card, CardHead, Delta, ScoreBar, ScoreRing, Sparkline, GradePill, Section, PageTitle, LockOverlay, MetricRow, gradeOf, gradeTone, ProductTile, BrandMark, useAnimatedNumber, Counter, HeroGauge });
