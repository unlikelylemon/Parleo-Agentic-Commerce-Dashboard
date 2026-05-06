// Page: Overview v3 — analytics console layout.
// Form language inspired by Metoric / Make: KPI strip + segmented tabs + hairline cards + right-rail funnel.
// All Parleo: white canvas, Inter Tight, #0166FF accent, status palette preserved.
// All DATA preserved verbatim — Sephora merchant, dimensions, leakage, recs, promotions.

const { useState: useStateV3, useMemo: useMemoV3 } = React;

function OverviewV3({ mode, setMode, setPage }) {
  const D = DATA;
  const obs = mode === 'observed';
  const comp = obs ? D.composite.observed : D.composite.full;
  const ars  = obs ? D.ars.observed       : D.ars.full;
  const adpi = obs ? D.adpi.observed      : D.adpi.full;
  const leak = obs ? D.leakage.observed   : D.leakage.full;
  const recs = (obs ? D.recommendations.observed : D.recommendations.full).slice(0, 3);
  const [tab, setTab] = useStateV3('overview');

  return (
    <div style={{ paddingBottom: 56, maxWidth: 1480 }}>
      {/* Action bar — segmented view tabs left, filters right */}
      <ActionBar tab={tab} setTab={setTab}/>

      {/* KPI strip — top */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: mode === 'full' ? 'repeat(6, 1fr)' : 'repeat(5, 1fr)',
        gap: 14,
        marginTop: 18,
      }}>
        <KpiCard
          eyebrow="Composite"
          value={comp.score}
          unit={`/100 · ${comp.grade}`}
          delta={comp.delta}
          deltaTone="visible"
          icon="target"
          accent
          footnote={`${comp.delta} pts vs prior month`}
        />
        <KpiCard
          eyebrow="Share of Algorithm"
          value={22}
          unit="% · proprietary"
          delta="↘ −4 pts QoQ"
          deltaTone="invisible"
          icon="sparkles"
          tone="invisible"
          footnote="vs Amazon 31% · Ulta 28%"
        />
        <KpiCard
          eyebrow="ARS · Readiness"
          value={ars.score}
          unit={`/100 · ${ars.grade}`}
          delta={ars.delta}
          deltaTone="visible"
          icon="shield-check"
          footnote="Are you in the room?"
        />
        <KpiCard
          eyebrow="ADPI · Performance"
          value={adpi.score}
          unit={`/100 · ${adpi.grade}`}
          delta={adpi.delta}
          deltaTone="visible"
          icon="tag"
          footnote={obs ? '2 of 4 dims locked' : 'all dims active'}
        />
        <KpiCard
          eyebrow="Leakage / qtr"
          value={obs ? `$${D.leakage.observed.low}–${D.leakage.observed.high}` : `$${D.leakage.full.measured}`}
          unit="K"
          delta="↓ 38%"
          deltaTone="visible"
          icon="alert-triangle"
          tone="invisible"
          footnote={`${D.leakage.audited} promotions audited`}
        />
        {mode === 'full' && (
          <KpiCard
            eyebrow="Agent revenue"
            value="$1.2"
            unit="M / qtr"
            delta="+18% MoM"
            deltaTone="visible"
            icon="trending-up"
            tone="visible"
            footnote="4 platforms attributed"
          />
        )}
      </div>

      {/* MAIN CHART + RIGHT RAIL */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 360px',
        gap: 14,
        marginTop: 14,
      }}>
        <div style={{ minWidth: 0 }}>
          <CompositeChart D={D} comp={comp} obs={obs}/>
        </div>
        <DimensionFunnel D={D} mode={mode} setPage={setPage}/>
      </div>

      {/* SHARE OF ALGORITHM — Parleo's proprietary signal. Always-on. */}
      <ShareOfAlgorithmHero D={D} setPage={setPage}/>

      {/* FINANCIAL ROW — leakage detail + promotions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 14,
        marginTop: 14,
      }}>
        <LeakageDetailCard leak={leak} obs={obs} D={D}/>
        <PromotionsCard D={D}/>
      </div>

      {/* RECOMMENDATIONS */}
      <RecommendationsCard recs={recs} obs={obs} D={D} setPage={setPage}/>
    </div>
  );
}


/* ============================================================
   ACTION BAR — title hidden (in topbar), segmented tabs + filter row.
   Modeled on Metoric: Overview / Order / Sales tab style.
   ============================================================ */

function ActionBar({ tab, setTab }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '4px 0',
      flexWrap: 'wrap',
    }}>
      <Segmented
        items={[
          { id:'overview',     label:'Overview',     icon:'layout-grid' },
          { id:'composite',    label:'Composite',    icon:'target' },
          { id:'leakage',      label:'Leakage',      icon:'alert-triangle' },
          { id:'recommended',  label:'Recommended',  icon:'list-checks' },
        ]}
        active={tab}
        onChange={setTab}
      />
      <div style={{ display:'flex', alignItems:'center', gap: 8, flexWrap:'wrap' }}>
        <IconBtn title="Refresh" icon="circle-dot" pulse/>
      </div>
    </div>
  );
}

function Segmented({ items, active, onChange }) {
  return (
    <div style={{
      display:'inline-flex', alignItems:'center', gap: 4,
      padding: 4,
      background:'var(--canvas-soft)',
      borderRadius: 12,
      border:'1px solid var(--border)',
    }}>
      {items.map(it => {
        const isActive = it.id === active;
        return (
          <button key={it.id} onClick={() => onChange(it.id)} style={{
            display:'inline-flex', alignItems:'center', gap: 7,
            height: 32, padding:'0 14px',
            border:'none', borderRadius: 9,
            cursor:'pointer', fontFamily:'inherit',
            fontSize: 13, fontWeight: 500, letterSpacing:'-0.005em',
            background: isActive ? 'var(--surface)' : 'transparent',
            color: isActive ? 'var(--ink)' : 'var(--text-muted)',
            boxShadow: isActive ? '0 1px 2px rgba(20,30,80,0.06), 0 0 0 1px var(--border)' : 'none',
          }}>
            <Icon name={it.icon} size={13} color={isActive ? 'var(--accent)' : 'var(--text-muted)'}/>
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

function FilterPill({ icon, label }) {
  return (
    <button style={{
      display:'inline-flex', alignItems:'center', gap: 8,
      height: 36, padding:'0 14px', borderRadius: 999,
      background: 'var(--surface)', border:'1px solid var(--border)',
      fontFamily:'inherit', fontSize: 12.5, fontWeight: 500,
      color:'var(--ink)', cursor:'pointer', whiteSpace:'nowrap',
    }}>
      <Icon name={icon} size={12} color="var(--text-muted)"/>
      {label}
      <Icon name="chevron-down" size={11} color="var(--text-muted)"/>
    </button>
  );
}

function IconBtn({ title, icon, pulse }) {
  return (
    <button title={title} style={{
      width: 36, height: 36, borderRadius: 999,
      background:'var(--surface)', border:'1px solid var(--border)',
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      cursor:'pointer', position:'relative',
    }}>
      <Icon name={icon} size={13} color="var(--ink)"/>
      {pulse && <span style={{
        position:'absolute', top:6, right:6,
        width:6, height:6, borderRadius:999,
        background:'var(--visible)',
        boxShadow:'0 0 0 2px var(--surface), 0 0 0 4px rgba(20,168,107,0.18)',
      }}></span>}
    </button>
  );
}

function PrimaryBtn({ children, icon }) {
  const [hover, setHover] = useStateV3(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display:'inline-flex', alignItems:'center', gap: 8,
        height: 36, padding:'0 16px', borderRadius: 10,
        background: hover ? '#0149B8' : 'var(--accent)',
        color:'#fff', border:'none',
        fontSize: 13, fontWeight: 600, letterSpacing:'-0.005em',
        fontFamily:'inherit', cursor:'pointer',
        boxShadow: hover ? '0 4px 12px -4px rgba(1,102,255,0.45)' : '0 1px 2px rgba(1,102,255,0.25)',
        transition:'all .15s ease',
      }}>
      {icon && <Icon name={icon} size={12} color="#fff"/>}
      {children}
    </button>
  );
}

function ModeToggleSoft({ mode, setMode }) {
  return (
    <div style={{
      display:'inline-flex', padding: 3,
      background:'var(--canvas-soft)',
      borderRadius: 999,
      border:'1px solid var(--border)',
    }}>
      {[
        { id:'observed', label:'Observed', icon:'eye' },
        { id:'full',     label:'Full',     icon:'zap' },
      ].map(t => {
        const active = mode === t.id;
        return (
          <button key={t.id} onClick={() => setMode(t.id)} style={{
            display:'inline-flex', alignItems:'center', gap: 6,
            height: 28, padding:'0 13px', borderRadius: 999,
            border:'none', cursor:'pointer', fontFamily:'inherit',
            fontSize: 12.5, fontWeight: 500,
            background: active ? 'var(--ink)' : 'transparent',
            color: active ? '#fff' : 'var(--text-muted)',
            boxShadow: active ? '0 1px 2px rgba(11,18,32,0.18)' : 'none',
          }}>
            <Icon name={t.icon} size={11} color={active ? '#fff' : 'var(--text-muted)'}/>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}


/* ============================================================
   KPI CARD — top strip. Hairline border. Eyebrow + corner icon
   + value + delta pill + footnote with arrow.
   ============================================================ */

function KpiCard({ eyebrow, value, unit, delta, deltaTone='visible', icon, footnote, accent, tone }) {
  const animated = typeof value === 'number' ? useAnimatedNumber(value, 1200) : null;
  const display = animated != null ? Math.round(animated) : value;
  const valColor = tone === 'invisible' ? 'var(--invisible-ink)'
                 : tone === 'visible'   ? 'var(--visible-ink)'
                 : 'var(--ink)';
  return (
    <div style={{
      position:'relative',
      background:'var(--surface)',
      border:'1px solid var(--border)',
      borderRadius: 14,
      padding: 16,
      overflow: 'hidden',
    }}>
      {accent && <div style={{
        position:'absolute', top:0, left:0, right:0, height:2,
        background:'linear-gradient(90deg, var(--accent) 0%, rgba(1,102,255,0.4) 100%)',
      }}></div>}

      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap: 8, marginBottom: 12 }}>
        <span style={{
          fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase',
          color:'var(--text-muted)',
        }}>{eyebrow}</span>
        <span style={{
          width: 28, height: 28, borderRadius: 8,
          background: accent ? 'rgba(1,102,255,0.08)' : 'var(--canvas-soft)',
          border: '1px solid var(--border)',
          display:'inline-flex', alignItems:'center', justifyContent:'center',
        }}>
          <Icon name={icon} size={13} color={accent ? 'var(--accent)' : 'var(--text-muted)'}/>
        </span>
      </div>

      <div style={{ display:'flex', alignItems:'baseline', gap: 8, flexWrap:'wrap', marginBottom: 8 }}>
        <span style={{
          fontFamily:'var(--font-sans)', fontWeight: 600,
          fontSize: 28, letterSpacing:'-0.025em',
          color: valColor, lineHeight: 1,
          fontVariantNumeric:'tabular-nums',
        }}>{display}</span>
        {unit && <span style={{ fontSize: 12, color:'var(--text-muted)', letterSpacing:'-0.005em' }}>{unit}</span>}
        {delta && <DeltaPill tone={deltaTone}>{delta}</DeltaPill>}
      </div>

      <div style={{
        display:'flex', alignItems:'center', justifyContent:'space-between',
        paddingTop: 10, borderTop: '1px solid var(--border)',
      }}>
        <span style={{ fontSize: 11.5, color:'var(--text-muted)', letterSpacing:'-0.005em' }}>{footnote}</span>
        <Icon name="arrow-right" size={11} color="var(--text-faint)"/>
      </div>
    </div>
  );
}

function DeltaPill({ children, tone='visible' }) {
  const m = {
    visible:   { bg:'rgba(20,168,107,0.10)',  ink:'var(--visible-ink)' },
    partial:   { bg:'rgba(201,154,46,0.12)',  ink:'var(--partial-ink)' },
    invisible: { bg:'rgba(196,69,48,0.10)',   ink:'var(--invisible-ink)' },
  }[tone] || { bg:'var(--canvas-soft)', ink:'var(--text-muted)' };
  // flatten children to a string for arrow direction detection
  const flat = React.Children.toArray(children).map(c => typeof c === 'string' || typeof c === 'number' ? String(c) : '').join('');
  const isDown = flat.includes('↓') || flat.trim().startsWith('-') || flat.trim().startsWith('−');
  const cleaned = flat.replace(/[↓↑↗↘]\s*/g, '');
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap: 3,
      height: 20, padding:'0 7px', borderRadius: 999,
      background: m.bg, color: m.ink,
      fontSize: 10.5, fontWeight: 600,
      fontVariantNumeric:'tabular-nums',
    }}>
      <Icon name={isDown ? 'arrow-down' : 'arrow-up'} size={9} color={m.ink}/>
      {cleaned}
    </span>
  );
}


/* ============================================================
   COMPOSITE CHART CARD — main left panel.
   Big composite # + benchmark + trend area chart.
   ============================================================ */

function CompositeChart({ D, comp, obs }) {
  return (
    <div style={cardHairlineStyle()}>
      {/* Card head */}
      <div style={{
        display:'flex', alignItems:'flex-start', justifyContent:'space-between',
        padding: '20px 22px 14px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>
            COMPOSITE TREND
          </div>
          <div style={{ display:'flex', alignItems:'baseline', gap: 12, marginTop: 8 }}>
            <span style={{
              fontFamily:'var(--font-sans)', fontWeight: 600,
              fontSize: 36, letterSpacing:'-0.03em',
              color:'var(--ink)', lineHeight: 1,
              fontVariantNumeric:'tabular-nums',
            }}>{comp.score}</span>
            <DeltaPill tone="visible">{comp.delta} pts</DeltaPill>
            <span style={{ fontSize: 12, color:'var(--text-muted)' }}>{obs ? 'observed audit' : 'full audit'}</span>
          </div>
        </div>

        {/* legend */}
        <div style={{ display:'flex', alignItems:'center', gap: 14, paddingTop: 6 }}>
          <LegendDot color="var(--accent)" label={obs ? 'Observed' : 'Full'}/>
          <LegendDot color="rgba(70,69,85,0.45)" label="Industry avg"/>
          <LegendDot color="rgba(70,69,85,0.7)" label="Top 25%"/>
        </div>
      </div>

      {/* Chart */}
      <div style={{ padding: '14px 12px 8px' }}>
        <CompositeAreaChart
          self={D.composite.history}
          months={D.composite.historyMonths}
          industry={D.composite.industryAvg}
          topQuartile={D.composite.topQuartile}
        />
      </div>

      {/* Footer rail — three benchmark stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        borderTop: '1px solid var(--border)',
      }}>
        {[
          { label:'Your score',    value:comp.score,            color:'var(--accent)',         delta:comp.delta },
          { label:'Top 25%',       value:D.composite.topQuartile, color:'rgba(70,69,85,0.7)',  delta:null },
          { label:'Industry avg',  value:D.composite.industryAvg, color:'rgba(70,69,85,0.45)', delta:null },
        ].map((b, i) => (
          <div key={b.label} style={{
            padding:'14px 22px',
            borderLeft: i ? '1px solid var(--border)' : 'none',
            display:'flex', flexDirection:'column', gap: 4,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap: 7 }}>
              <span style={{ width:8, height:8, borderRadius:999, background:b.color }}></span>
              <span style={{ fontSize: 11.5, color:'var(--text-muted)', fontWeight: 500 }}>{b.label}</span>
            </div>
            <div style={{ display:'flex', alignItems:'baseline', gap: 8 }}>
              <span style={{
                fontFamily:'var(--font-sans)', fontWeight: 600,
                fontSize: 22, letterSpacing:'-0.02em',
                color:'var(--ink)', fontVariantNumeric:'tabular-nums', lineHeight: 1,
              }}>{b.value}</span>
              {b.delta && <DeltaPill tone="visible">{b.delta}</DeltaPill>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap: 6, fontSize: 12, color:'var(--text-muted)' }}>
      <span style={{ width:8, height:8, borderRadius:999, background:color }}></span>
      {label}
    </span>
  );
}

function CompositeAreaChart({ self, months, industry, topQuartile }) {
  const W = 740, H = 230;
  const pX = 36, pT = 16, pB = 28;
  const innerH = H - pT - pB;
  const innerW = W - pX * 2;
  const max = 100, min = 0;
  const xOf = (i) => pX + (i / (self.length - 1)) * innerW;
  const yOf = (v) => pT + innerH - ((v - min) / (max - min)) * innerH;

  // Self path
  const selfPath = self.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i)} ${yOf(v)}`).join(' ');
  const selfFill = `${selfPath} L ${xOf(self.length - 1)} ${yOf(0)} L ${xOf(0)} ${yOf(0)} Z`;

  // industry & topQ horizontal
  const indY = yOf(industry);
  const topY = yOf(topQuartile);

  const tooltipIdx = self.length - 1;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height:'auto', display:'block' }}>
      <defs>
        <linearGradient id="self-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
        </linearGradient>
        <pattern id="dot-grid" x="0" y="0" width="36" height="32" patternUnits="userSpaceOnUse">
          <circle cx="0" cy="0" r="0.7" fill="rgba(70,69,85,0.18)"/>
        </pattern>
      </defs>

      {/* dot grid background */}
      <rect x={pX} y={pT} width={innerW} height={innerH} fill="url(#dot-grid)" opacity="0.5"/>

      {/* y-axis labels */}
      {[0, 25, 50, 75, 100].map(v => (
        <g key={v}>
          <line x1={pX} y1={yOf(v)} x2={W - pX} y2={yOf(v)}
            stroke="rgba(70,69,85,0.06)" strokeWidth="1"/>
          <text x={pX - 8} y={yOf(v) + 3.5} textAnchor="end"
            fontSize="9.5" fontFamily="var(--font-mono)"
            fill="rgba(70,69,85,0.5)">{v}</text>
        </g>
      ))}

      {/* benchmark lines */}
      <line x1={pX} y1={indY} x2={W - pX} y2={indY}
        stroke="rgba(70,69,85,0.45)" strokeWidth="1" strokeDasharray="3 4"/>
      <text x={W - pX - 4} y={indY - 5} textAnchor="end"
        fontSize="9.5" fontFamily="var(--font-mono)"
        fontWeight="500" fill="rgba(70,69,85,0.55)" letterSpacing="0.04em">
        INDUSTRY {industry}
      </text>

      <line x1={pX} y1={topY} x2={W - pX} y2={topY}
        stroke="rgba(70,69,85,0.7)" strokeWidth="1" strokeDasharray="3 4"/>
      <text x={W - pX - 4} y={topY - 5} textAnchor="end"
        fontSize="9.5" fontFamily="var(--font-mono)"
        fontWeight="500" fill="rgba(70,69,85,0.7)" letterSpacing="0.04em">
        TOP 25% {topQuartile}
      </text>

      {/* self area + line */}
      <path d={selfFill} fill="url(#self-fill)"/>
      <path d={selfPath} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>

      {/* dots */}
      {self.map((v, i) => (
        <g key={i}>
          <circle cx={xOf(i)} cy={yOf(v)} r="3" fill="var(--accent)"/>
          {i === tooltipIdx && <circle cx={xOf(i)} cy={yOf(v)} r="6" fill="var(--accent)" opacity="0.18"/>}
        </g>
      ))}

      {/* tooltip on last point */}
      {(() => {
        const tx = xOf(tooltipIdx), ty = yOf(self[tooltipIdx]);
        const bw = 92, bh = 36, off = 14;
        const lx = Math.min(W - pX - bw - 4, Math.max(pX + 4, tx - bw / 2));
        const ly = ty - bh - off;
        return (
          <g>
            <rect x={lx} y={ly} width={bw} height={bh} rx="8"
              fill="var(--ink)" stroke="rgba(255,255,255,0.06)"/>
            <text x={lx + 10} y={ly + 14}
              fontSize="9" fontFamily="var(--font-mono)"
              fill="rgba(255,255,255,0.55)" letterSpacing="0.04em">SCORE</text>
            <text x={lx + 10} y={ly + 28}
              fontSize="13" fontWeight="600" fill="#fff"
              style={{ fontVariantNumeric:'tabular-nums' }} letterSpacing="-0.01em">{self[tooltipIdx]}</text>
            <text x={lx + bw - 10} y={ly + 28} textAnchor="end"
              fontSize="11" fill="rgba(255,255,255,0.55)">
              {months[tooltipIdx]}
            </text>
          </g>
        );
      })()}

      {/* x-axis month labels */}
      {months.map((m, i) => (
        <text key={m} x={xOf(i)} y={H - 6} textAnchor="middle"
          fontSize="10" fontFamily="var(--font-mono)"
          fill="rgba(70,69,85,0.55)">{m}</text>
      ))}
    </svg>
  );
}


/* ============================================================
   DIMENSION FUNNEL — right rail in 6-row form.
   Modeled on Metoric's Conversion Rate funnel rail.
   ============================================================ */

function DimensionFunnel({ D, mode, setPage }) {
  const obs = mode === 'observed';
  const dims = D.dimensionsSnapshot;
  return (
    <div style={cardHairlineStyle()}>
      <div style={{
        display:'flex', alignItems:'flex-start', justifyContent:'space-between',
        padding: '20px 22px 14px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>
            BREAKDOWN
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 600, color:'var(--ink)', marginTop: 6, letterSpacing:'-0.005em' }}>
            Dimensions
          </div>
        </div>
        <button style={{
          width: 28, height: 28, borderRadius: 8,
          background:'var(--canvas-soft)', border:'1px solid var(--border)',
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer',
        }} onClick={() => setPage && setPage('readiness')} title="Open">
          <Icon name="arrow-up-right" size={11} color="var(--text-muted)"/>
        </button>
      </div>

      <div style={{ padding: '4px 22px' }}>
        {dims.map((d, i, arr) => {
          const score = obs ? d.observed : d.full;
          const locked = score == null;
          const status = locked ? 'locked' : (score >= 75 ? 'visible' : score >= 55 ? 'partial' : 'invisible');
          return (
            <div key={d.name} style={{
              padding: '14px 0',
              borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 10, marginBottom: 7 }}>
                <div style={{ display:'flex', alignItems:'center', gap: 8, minWidth: 0 }}>
                  <StatusDotV3 status={status}/>
                  <span style={{
                    fontSize: 13, fontWeight: 500,
                    color: locked ? 'var(--text-muted)' : 'var(--ink)',
                    letterSpacing:'-0.005em',
                    whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
                  }}>{d.name}</span>
                </div>
                <span style={{
                  fontFamily:'var(--font-sans)', fontWeight: 600,
                  fontSize: 16, letterSpacing:'-0.015em',
                  color: locked ? 'var(--text-faint)' : 'var(--ink)',
                  fontVariantNumeric:'tabular-nums',
                  flex:'none',
                }}>{locked ? '—' : score}</span>
              </div>

              {/* progress strip */}
              <div style={{
                position:'relative', height: 4,
                background:'rgba(70,69,85,0.08)',
                borderRadius: 999, overflow:'hidden',
              }}>
                {!locked && <div style={{
                  width: `${score}%`, height: '100%',
                  background: status === 'visible' ? 'var(--visible)' : status === 'partial' ? 'var(--partial)' : 'var(--invisible)',
                  borderRadius: 999,
                }}></div>}
              </div>

              <div style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                marginTop: 6,
              }}>
                <span style={{
                  fontSize: 10.5, fontFamily:'var(--font-mono)',
                  color:'var(--text-muted)', letterSpacing:'0.04em',
                }}>{d.parent.toLowerCase()} · {d.tag.toLowerCase()}</span>
                {locked && <span style={{
                  fontSize: 10.5, color:'var(--text-faint)',
                  display:'inline-flex', alignItems:'center', gap: 4,
                }}>
                  <Icon name="lock" size={9} color="var(--text-faint)"/>
                  unlocks {d.full}
                </span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusDotV3({ status, size = 8 }) {
  const c = {
    visible:'var(--visible)',
    partial:'var(--partial)',
    invisible:'var(--invisible)',
    locked:'var(--text-faint)',
  }[status] || 'var(--text-faint)';
  return (
    <span style={{
      width: size, height: size, borderRadius: 999, background: c,
      flex:'none', display:'inline-block',
      boxShadow: status !== 'locked' ? `0 0 0 3px ${c}1f` : 'none',
    }}></span>
  );
}


/* ============================================================
   LEAKAGE DETAIL CARD — Hero $ figure, audit donut, methodology.
   ============================================================ */

function LeakageDetailCard({ leak, obs, D }) {
  const { visible, partial, invisible, audited } = D.leakage;
  const total = visible + partial + invisible;

  return (
    <div style={cardHairlineStyle()}>
      <CardHead
        eyebrow="THE FINANCIAL REALITY"
        title="Estimated quarterly leakage"
        sub={obs ? `${audited} active promotions audited` : 'Measured against actual agent-attributed conversions'}
        right={<DeltaPill tone="visible">↓ 38% QoQ</DeltaPill>}
      />

      <div style={{ padding: '18px 22px 22px', display:'grid', gridTemplateColumns:'1fr auto', gap: 24, alignItems:'center' }}>
        <div>
          <div style={{
            fontFamily:'var(--font-sans)', fontWeight: 600,
            fontSize: 56, letterSpacing:'-0.035em', color:'var(--invisible-ink)',
            lineHeight: 0.95, fontVariantNumeric:'tabular-nums',
            display:'flex', alignItems:'baseline', gap: 8, flexWrap:'wrap',
          }}>
            {obs ? (
              <>
                <span>${D.leakage.observed.low}</span>
                <span style={{ color:'rgba(70,69,85,0.3)', fontWeight:400 }}>–</span>
                <span>${D.leakage.observed.high}</span>
                <span style={{ fontSize:'0.5em', color:'var(--invisible-ink)', marginLeft: 4 }}>K</span>
              </>
            ) : (
              <>
                <span>${D.leakage.full.measured}</span>
                <span style={{ fontSize:'0.5em', color:'var(--invisible-ink)', marginLeft: 4 }}>K</span>
              </>
            )}
          </div>
          <p style={{ fontSize: 13, color:'var(--text)', margin:'14px 0 0', lineHeight: 1.55, maxWidth: 380 }}>
            {obs
              ? 'Invisible promotions don\'t compete in any agent purchase decision regardless of how attractive they are.'
              : 'Replaces the estimated range with a precise, monitorable figure.'}
          </p>
          <div style={{
            marginTop: 12, fontSize: 10.5, fontFamily:'var(--font-mono)',
            color:'var(--text-muted)', letterSpacing:'0.04em',
          }}>
            method · {leak.methodology}
          </div>
        </div>

        {/* Donut */}
        <DonutPromo visible={visible} partial={partial} invisible={invisible} total={total}/>
      </div>

      {/* Quarter trend strip */}
      <div style={{ borderTop:'1px solid var(--border)', padding: '14px 22px', display:'flex', alignItems:'center', gap: 14 }}>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>
          Quarterly trend
        </span>
        <div style={{ flex:1, display:'flex', alignItems:'center', gap: 12 }}>
          {D.leakage.history.map((q, i, arr) => (
            <React.Fragment key={q.q}>
              <div>
                <div style={{ fontSize: 10.5, color:'var(--text-faint)', fontFamily:'var(--font-mono)', letterSpacing:'0.04em' }}>{q.q}</div>
                <div style={{
                  fontSize: 13, fontWeight: i === arr.length-1 ? 600 : 500,
                  color: i === arr.length-1 ? 'var(--ink)' : 'var(--text-muted)',
                  fontVariantNumeric:'tabular-nums', letterSpacing:'-0.01em', marginTop: 2,
                }}>${q.low}–${q.high}K</div>
              </div>
              {i < arr.length-1 && <Icon name="arrow-right" size={11} color="var(--text-faint)"/>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function DonutPromo({ visible, partial, invisible, total }) {
  const r = 52, sw = 12;
  const C = 2 * Math.PI * r;
  const segments = [
    { v: invisible, color: 'var(--invisible)' },
    { v: partial,   color: 'var(--partial)'   },
    { v: visible,   color: 'var(--visible)'   },
  ];
  let offset = 0;
  return (
    <div style={{ position:'relative', width: 132, height: 132, flex:'none' }}>
      <svg viewBox="0 0 132 132" style={{ width:132, height: 132, transform:'rotate(-90deg)' }}>
        <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(70,69,85,0.06)" strokeWidth={sw}/>
        {segments.map((s, i) => {
          const len = (s.v / total) * C;
          const dasharray = `${len} ${C - len}`;
          const dashoffset = -offset;
          offset += len;
          return (
            <circle key={i} cx="66" cy="66" r={r}
              fill="none" stroke={s.color} strokeWidth={sw}
              strokeDasharray={dasharray} strokeDashoffset={dashoffset}/>
          );
        })}
      </svg>
      <div style={{
        position:'absolute', inset: 0,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      }}>
        <span style={{
          fontFamily:'var(--font-sans)', fontWeight: 600,
          fontSize: 26, letterSpacing:'-0.025em', color:'var(--ink)',
          fontVariantNumeric:'tabular-nums', lineHeight: 1,
        }}>{total}</span>
        <span style={{ fontSize: 9.5, color:'var(--text-muted)', letterSpacing:'0.08em', textTransform:'uppercase', marginTop: 3 }}>
          PROMOTIONS
        </span>
      </div>
    </div>
  );
}


/* ============================================================
   PROMOTIONS CARD — list of active promos with surface dots.
   ============================================================ */

function PromotionsCard({ D }) {
  return (
    <div style={cardHairlineStyle()}>
      <CardHead
        eyebrow="ACTIVE PROMOTIONS"
        title={`${D.promotions.length} promotions live`}
        sub="Audited across 5 agent surfaces"
        right={<button style={{
          height: 28, padding:'0 11px', borderRadius: 999,
          background:'var(--canvas-soft)', border:'1px solid var(--border)',
          fontSize: 12, fontWeight: 500, color:'var(--ink)', fontFamily:'inherit',
          cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 6,
        }}>
          <Icon name="filter" size={11} color="var(--text-muted)"/>
          Status
        </button>}
      />

      <div style={{ padding: '4px 22px 14px' }}>
        {D.promotions.slice(0, 6).map(([name, type, surfaces, status, note], i, arr) => (
          <div key={name} style={{
            display:'grid',
            gridTemplateColumns:'1fr auto auto',
            gap: 14, alignItems:'center',
            padding: '12px 0',
            borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none',
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{
                display:'flex', alignItems:'center', gap: 8,
                fontSize: 13, fontWeight: 500, color:'var(--ink)',
                letterSpacing:'-0.005em',
              }}>
                <StatusDotV3 status={status} size={6}/>
                <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{name}</span>
              </div>
              <div style={{
                fontSize: 11, color:'var(--text-muted)', marginTop: 3,
                fontFamily:'var(--font-mono)', letterSpacing:'0.02em',
                paddingLeft: 14,
              }}>{type.toLowerCase()} · {note.toLowerCase()}</div>
            </div>

            <div style={{ display:'flex', gap: 4, flex:'none' }}>
              {surfaces.map((s, j) => (
                <span key={j} style={{
                  width: 8, height: 8, borderRadius: 2,
                  background: s === 'v' ? 'var(--visible)'
                            : s === 'p' ? 'var(--partial)'
                            : 'rgba(196,69,48,0.6)',
                }}></span>
              ))}
            </div>

            <SoftBadgeV3 tone={status}>
              {status === 'visible' ? 'Visible' : status === 'partial' ? 'Partial' : 'Invisible'}
            </SoftBadgeV3>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ============================================================
   RECOMMENDATIONS CARD — task-style list.
   ============================================================ */

function RecommendationsCard({ recs, obs, D, setPage }) {
  return (
    <div style={{ ...cardHairlineStyle(), marginTop: 14 }}>
      <CardHead
        eyebrow="ACTION QUEUE"
        title="Top 3 recommendations"
        sub={obs
          ? 'In Observed mode, system connections rank highest because they unlock the largest portion of locked score.'
          : 'In Full mode, the queue shifts to optimization plays that compound on a measured baseline.'}
        right={<button style={{
          height: 32, padding:'0 14px', borderRadius: 10,
          background:'var(--canvas-soft)', border:'1px solid var(--border)',
          fontSize: 12.5, fontWeight: 500, color:'var(--ink)', fontFamily:'inherit',
          cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 7,
        }} onClick={() => setPage && setPage('recs')}>
          View all {(obs ? D.recommendations.observed : D.recommendations.full).length}
          <Icon name="arrow-right" size={11}/>
        </button>}
      />

      <div>
        {recs.map((r, i) => <RecRow key={i} rec={r} index={i+1} isLast={i === recs.length-1}/>)}
      </div>
    </div>
  );
}

function RecRow({ rec, index, isLast }) {
  const [hover, setHover] = useStateV3(false);
  const status = rec.priority === 'Critical' ? 'invisible' : rec.priority === 'High' ? 'partial' : 'visible';
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display:'grid',
        gridTemplateColumns:'40px 1fr 130px 170px 32px',
        gap: 18, alignItems:'center',
        padding: '18px 22px',
        borderBottom: isLast ? 'none' : '1px solid var(--border)',
        background: hover ? 'var(--canvas-soft)' : 'transparent',
        cursor:'pointer',
        transition:'background .15s ease',
      }}>
      <div style={{
        width: 28, height: 28, borderRadius: 999,
        background:'var(--canvas-soft)', border:'1px solid var(--border)',
        display:'inline-flex', alignItems:'center', justifyContent:'center',
        fontSize: 11.5, fontWeight: 600, color:'var(--text-muted)',
        fontFamily:'var(--font-mono)', letterSpacing:'0.02em',
      }}>{String(index).padStart(2,'0')}</div>

      <div style={{ minWidth: 0 }}>
        <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 6 }}>
          <SoftBadgeV3 tone={status}>{rec.priority}</SoftBadgeV3>
          <span style={{
            fontSize: 10.5, fontFamily:'var(--font-mono)',
            color:'var(--text-muted)', letterSpacing:'0.02em',
          }}>{rec.dimension.toLowerCase()}</span>
        </div>
        <div style={{
          fontSize: 14, fontWeight: 500,
          color:'var(--ink)', letterSpacing:'-0.005em',
          lineHeight: 1.4,
        }}>{rec.fix}</div>
        <div style={{
          marginTop: 4,
          fontSize: 11, color:'var(--text-muted)',
          fontFamily:'var(--font-mono)', letterSpacing:'0.02em',
        }}>effort={rec.effort.toLowerCase()} · timeline={rec.timeline}</div>
      </div>

      <div style={{ display:'flex', flexDirection:'column' }}>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>
          score
        </span>
        <span style={{
          marginTop: 4,
          fontSize: 22, fontWeight: 600, color:'var(--accent)',
          letterSpacing:'-0.02em', fontVariantNumeric:'tabular-nums', lineHeight: 1.05,
        }}>
          {rec.score}<span style={{ fontSize: 12, color:'var(--text-muted)', fontWeight:400, marginLeft: 3 }}>pts</span>
        </span>
      </div>

      <div style={{ display:'flex', flexDirection:'column' }}>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-muted)' }}>
          revenue
        </span>
        <span style={{
          marginTop: 4,
          fontSize: 13, fontWeight: 500,
          color:'var(--ink)', letterSpacing:'-0.005em', lineHeight: 1.3,
        }}>{rec.revenue}</span>
      </div>

      <Icon name="arrow-right" size={14} color={hover ? 'var(--accent)' : 'var(--text-faint)'}/>
    </div>
  );
}


/* ============================================================
   SHARE OF ALGORITHM HERO — Parleo's proprietary signal.
   Combines: headline 22% + competitor stack + 6-mo trend + 4 sub-metrics + platform mini-bars.
   ============================================================ */

function ShareOfAlgorithmHero({ D, setPage }) {
  const soa = D.shareOfAlgorithm;
  const me = 22, ulta = 28, amazon = 31, nordstrom = 19;
  const competitors = [
    { name: 'Sephora',   value: me,        color: 'var(--accent)',  isMe: true  },
    { name: 'Amazon',    value: amazon,    color: '#1A1A1F',        isMe: false },
    { name: 'Ulta',      value: ulta,      color: '#7C7A8B',        isMe: false },
    { name: 'Nordstrom', value: nordstrom, color: '#C8C4BD',        isMe: false },
  ].sort((a, b) => b.value - a.value);

  return (
    <div style={{ marginTop: 14, ...cardHairlineStyle(), position: 'relative', overflow:'hidden' }}>
      {/* Proprietary stripe */}
      <div style={{
        position:'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, var(--accent) 0%, #6E5BFF 50%, var(--accent) 100%)',
      }}></div>

      {/* Header */}
      <div style={{
        display:'flex', alignItems:'flex-start', justifyContent:'space-between',
        gap: 16, padding: '20px 22px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 6 }}>
            <span style={{
              display:'inline-flex', alignItems:'center', gap: 5,
              fontSize: 10, fontWeight: 700, letterSpacing:'0.12em', textTransform:'uppercase',
              color:'var(--accent)',
              background:'rgba(1,102,255,0.08)',
              padding:'4px 8px', borderRadius: 4,
            }}>
              <Icon name="sparkles" size={10} color="var(--accent)"/>
              Parleo proprietary · always-on
            </span>
            <span style={{
              fontSize: 10.5, fontFamily:'var(--font-mono)',
              color:'var(--text-muted)', letterSpacing:'0.04em',
            }}>weekly refresh · 75 queries × 10 runs × 4 platforms</span>
          </div>
          <div style={{
            fontSize: 18, fontWeight: 600, color:'var(--ink)',
            letterSpacing:'-0.015em', lineHeight: 1.3,
          }}>
            Share of Algorithm — the metric we own
          </div>
          <div style={{
            fontSize: 12.5, color:'var(--text-muted)', marginTop: 4,
            lineHeight: 1.5, letterSpacing:'-0.005em', maxWidth: 720,
          }}>
            How often AI agents recommend Sephora vs competitors when consumers ask shopping-intent questions in beauty.
          </div>
        </div>
        <button onClick={() => setPage && setPage('soa')} style={{
          height: 32, padding:'0 14px', borderRadius: 10,
          background:'var(--canvas-soft)', border:'1px solid var(--border)',
          fontSize: 12.5, fontWeight: 500, color:'var(--ink)', fontFamily:'inherit',
          cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 7, flex:'none',
        }}>
          Open full view
          <Icon name="arrow-up-right" size={11}/>
        </button>
      </div>

      {/* Body — 3-column: hero number / competitor stack / trend */}
      <div style={{
        display:'grid',
        gridTemplateColumns: 'minmax(260px, 1.05fr) minmax(280px, 1.4fr) minmax(280px, 1.4fr)',
        gap: 0,
      }}>
        {/* COL 1 — Hero rank */}
        <div style={{ padding:'22px 22px 22px', borderRight:'1px solid var(--border)' }}>
          <div style={{
            fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em',
            textTransform:'uppercase', color:'var(--text-muted)',
            display:'flex', alignItems:'center', gap: 6,
          }}>
            <Icon name="target" size={11} color="var(--text-muted)"/>
            Your share
          </div>
          <div style={{ display:'flex', alignItems:'baseline', gap: 8, marginTop: 14 }}>
            <span style={{
              fontFamily:'var(--font-sans)', fontWeight: 600,
              fontSize: 56, letterSpacing:'-0.035em',
              color:'var(--ink)', lineHeight: 0.95,
              fontVariantNumeric:'tabular-nums',
            }}>22</span>
            <span style={{
              fontSize: 22, color:'var(--text-muted)', fontWeight: 500,
              letterSpacing:'-0.02em', lineHeight: 1,
            }}>%</span>
          </div>
          <div style={{
            marginTop: 10, fontSize: 12, color:'var(--text)', lineHeight: 1.5,
            letterSpacing:'-0.005em', maxWidth: 240,
          }}>
            <strong style={{ color:'var(--invisible-ink)', fontWeight: 600 }}>3rd of 4</strong> in beauty category. You trail Amazon by 9 points and Ulta by 6.
          </div>
          <div style={{
            marginTop: 12, padding:'10px 12px',
            background:'rgba(196,69,48,0.06)',
            border:'1px solid rgba(196,69,48,0.18)',
            borderRadius: 8,
            display:'flex', alignItems:'flex-start', gap: 8,
          }}>
            <Icon name="alert-triangle" size={11} color="var(--invisible-ink)"/>
            <div style={{ fontSize: 11.5, color:'var(--invisible-ink)', lineHeight: 1.4 }}>
              <strong style={{ fontWeight: 600 }}>Declining 4 pts QoQ.</strong> Every point of share is roughly $310K of agent-attributed GMV at current category volume.
            </div>
          </div>
        </div>

        {/* COL 2 — Competitor stack */}
        <div style={{ padding:'22px 22px', borderRight:'1px solid var(--border)' }}>
          <div style={{
            fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em',
            textTransform:'uppercase', color:'var(--text-muted)',
            display:'flex', alignItems:'center', gap: 6,
            marginBottom: 16,
          }}>
            <Icon name="bar-chart-2" size={11} color="var(--text-muted)"/>
            Beauty category — share of mentions
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap: 12 }}>
            {competitors.map(c => (
              <div key={c.name} style={{ display:'flex', alignItems:'center', gap: 10 }}>
                <div style={{
                  width: 70, fontSize: 12, fontWeight: c.isMe ? 600 : 500,
                  color: c.isMe ? 'var(--accent)' : 'var(--text)',
                  letterSpacing:'-0.005em',
                  display:'flex', alignItems:'center', gap: 6,
                }}>
                  {c.isMe && <span style={{
                    fontSize: 8.5, fontWeight: 700, color: 'var(--accent)',
                    letterSpacing:'0.1em', textTransform:'uppercase',
                  }}>You</span>}
                  {!c.isMe && c.name}
                  {c.isMe && <span>{c.name}</span>}
                </div>
                <div style={{
                  flex: 1, position:'relative', height: 22, borderRadius: 5,
                  background:'rgba(70,69,85,0.06)', overflow:'hidden',
                }}>
                  <div style={{
                    position:'absolute', top: 0, left: 0, bottom: 0,
                    width: `${(c.value / 40) * 100}%`,
                    background: c.color,
                    borderRadius: 5,
                  }}></div>
                  {/* "Your" reference line on competitor bars */}
                  {!c.isMe && (
                    <div style={{
                      position:'absolute', top: -3, bottom: -3,
                      left: `${(me / 40) * 100}%`,
                      width: 1, background:'var(--accent)', opacity: 0.4,
                    }}></div>
                  )}
                </div>
                <div style={{
                  width: 56, textAlign:'right',
                  fontFamily:'var(--font-sans)', fontWeight: 600,
                  fontSize: 16, letterSpacing:'-0.015em',
                  color: c.isMe ? 'var(--accent)' : 'var(--ink)',
                  fontVariantNumeric:'tabular-nums',
                }}>
                  {c.value}<span style={{ fontSize: 11, color:'var(--text-muted)', fontWeight: 400, marginLeft: 2 }}>%</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 14, paddingTop: 12, borderTop:'1px dashed var(--border)',
            fontSize: 11, color:'var(--text-muted)', letterSpacing:'-0.005em',
            display:'flex', alignItems:'center', gap: 6,
          }}>
            <span style={{ width: 10, height: 1, background:'var(--accent)', display:'inline-block' }}></span>
            Reference line = your share, projected across competitors
          </div>
        </div>

        {/* COL 3 — Trend + sub-metrics */}
        <div style={{ padding:'22px 22px', display:'flex', flexDirection:'column', gap: 16 }}>
          <div>
            <div style={{
              fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em',
              textTransform:'uppercase', color:'var(--text-muted)',
              display:'flex', alignItems:'center', gap: 6,
              marginBottom: 10,
            }}>
              <Icon name="trending-down" size={11} color="var(--text-muted)"/>
              6-month trend · agent recommendation rate
            </div>
            <SoaSparkline values={soa.recRate} months={['Nov','Dec','Jan','Feb','Mar','Apr']}/>
          </div>

          <div style={{
            display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 0,
            background:'var(--canvas-soft)',
            border:'1px solid var(--border)',
            borderRadius: 8, overflow:'hidden',
          }}>
            {soa.cards.map((c, i) => (
              <div key={c.metric} style={{
                padding:'10px 11px',
                borderRight: i < 3 ? '1px solid var(--border)' : 'none',
                background:'var(--surface)',
              }}>
                <div style={{
                  fontSize: 9, fontWeight: 700, letterSpacing:'0.08em',
                  textTransform:'uppercase',
                  color: c.tone === 'invisible' ? 'var(--invisible-ink)'
                       : c.tone === 'partial'   ? 'var(--partial-ink)'
                       : 'var(--text-muted)',
                  whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
                }}>{c.metric}</div>
                <div style={{
                  fontFamily:'var(--font-sans)', fontWeight: 600,
                  fontSize: 18, letterSpacing:'-0.018em',
                  color:'var(--ink)', fontVariantNumeric:'tabular-nums',
                  marginTop: 4, lineHeight: 1,
                }}>{c.value}</div>
                <div style={{
                  marginTop: 4, fontSize: 9.5, fontFamily:'var(--font-mono)',
                  color: c.trend.startsWith('↘') ? 'var(--invisible-ink)'
                       : c.trend.startsWith('↗') ? 'var(--visible-ink)'
                       : 'var(--text-muted)',
                  letterSpacing:'0.02em',
                  whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
                }}>{c.trend}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SoaSparkline({ values, months }) {
  const W = 280, H = 64;
  const pT = 6, pB = 16, pX = 4;
  const innerH = H - pT - pB;
  const innerW = W - pX * 2;
  const max = Math.max(...values) + 2;
  const min = Math.min(...values) - 2;
  const xOf = (i) => pX + (i / (values.length - 1)) * innerW;
  const yOf = (v) => pT + innerH - ((v - min) / (max - min)) * innerH;
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i)} ${yOf(v)}`).join(' ');
  const fill = `${path} L ${xOf(values.length - 1)} ${pT + innerH} L ${xOf(0)} ${pT + innerH} Z`;
  const lastIdx = values.length - 1;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width:'100%', height: H, display:'block' }}>
      <defs>
        <linearGradient id="soa-spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--invisible)" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="var(--invisible)" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={fill} fill="url(#soa-spark-fill)"/>
      <path d={path} fill="none" stroke="var(--invisible)" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round"/>
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={xOf(i)} cy={yOf(v)} r={i === lastIdx ? 3.5 : 2}
            fill={i === lastIdx ? 'var(--invisible)' : 'var(--surface)'}
            stroke="var(--invisible)" strokeWidth={i === lastIdx ? 0 : 1.5}/>
        </g>
      ))}
      {/* Last value label */}
      <text x={xOf(lastIdx) - 6} y={yOf(values[lastIdx]) - 8}
        textAnchor="end" fontSize="10" fontWeight="600"
        fontFamily="var(--font-sans)" fill="var(--invisible-ink)"
        style={{ fontVariantNumeric:'tabular-nums' }}>
        {values[lastIdx]}%
      </text>
      {/* Month labels — first and last only */}
      <text x={xOf(0)} y={H - 3} textAnchor="start"
        fontSize="9" fontFamily="var(--font-mono)"
        fill="var(--text-muted)" letterSpacing="0.04em">{months[0]}</text>
      <text x={xOf(lastIdx)} y={H - 3} textAnchor="end"
        fontSize="9" fontFamily="var(--font-mono)"
        fill="var(--text-muted)" letterSpacing="0.04em">{months[lastIdx]}</text>
    </svg>
  );
}


/* ============================================================
   SHARED PRIMITIVES
   ============================================================ */

function cardHairlineStyle() {
  return {
    background:'var(--surface)',
    border:'1px solid var(--border)',
    borderRadius: 14,
    overflow: 'hidden',
  };
}

function CardHead({ eyebrow, title, sub, right }) {
  return (
    <div style={{
      display:'flex', alignItems:'flex-start', justifyContent:'space-between',
      gap: 16, padding:'18px 22px 14px',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{
          fontSize: 10.5, fontWeight: 600, letterSpacing:'0.08em',
          textTransform:'uppercase', color:'var(--text-muted)',
        }}>{eyebrow}</div>
        <div style={{
          fontSize: 14.5, fontWeight: 600, color:'var(--ink)',
          marginTop: 6, letterSpacing:'-0.005em',
        }}>{title}</div>
        {sub && <div style={{
          fontSize: 12.5, color:'var(--text-muted)',
          marginTop: 4, lineHeight: 1.45, letterSpacing:'-0.005em',
        }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function SoftBadgeV3({ children, tone='neutral' }) {
  const m = {
    visible:   { bg:'rgba(20,168,107,0.10)',  ink:'var(--visible-ink)' },
    partial:   { bg:'rgba(201,154,46,0.12)',  ink:'var(--partial-ink)' },
    invisible: { bg:'rgba(196,69,48,0.10)',   ink:'var(--invisible-ink)' },
    accent:    { bg:'rgba(1,102,255,0.10)',   ink:'var(--accent-ink)' },
    neutral:   { bg:'var(--canvas-soft)',     ink:'var(--text-muted)' },
  }[tone] || { bg:'var(--canvas-soft)', ink:'var(--text-muted)' };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center',
      height: 22, padding:'0 9px', borderRadius: 6,
      background:m.bg, color:m.ink,
      fontSize: 10.5, fontWeight: 600, letterSpacing:'0.02em',
    }}>{children}</span>
  );
}

window.OverviewV3 = OverviewV3;
