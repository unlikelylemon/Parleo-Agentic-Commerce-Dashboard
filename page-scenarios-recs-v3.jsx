// Visual replacements for ScenarioModelingV2 + RecommendationsV2.
// Replaces dense 4-column / 8-column tables with narrative card compositions.

const { useState: useStateSR } = React;


/* ============================================================
   SCENARIOS — composite-arc + driver bar strips + flagship hero
   ============================================================ */

function ScenarioModelingV3({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  const scenarios = obs ? D.scenarios.observed : D.scenarios.full;
  return (
    <div>
      <PageTitle
        eyebrow="Audit · what-if"
        title="Scenario Modeling"
        kicker={obs ? 'path to recovery' : 'path to leadership'}
        sub={obs
          ? 'Three modeled improvement scenarios. Each shows projected score change, score-driver shifts, and revenue implications. Stacking all three is the recommended quarter plan.'
          : 'Three modeled optimization scenarios on the full integration baseline. The flagship play has the largest revenue impact.'}/>

      <div style={{ display:'grid', gridTemplateColumns:'1fr', gap: 18 }}>
        {scenarios.map((s, i) => <ScenarioCardV3 key={i} scenario={s} index={i+1}/>)}
      </div>

      <Section eyebrow="Stacking effect" title="If you ship all three">
        <Card padding={0} style={{ overflow:'hidden' }}>
          <div style={{ padding:'22px 28px', display:'flex', flexWrap:'wrap', gap: 22, alignItems:'center', justifyContent:'space-between',
            background:'linear-gradient(120deg, rgba(1,102,255,0.08), transparent 60%)' }}>
            <div style={{ flex: 1, minWidth: 360 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-ink)', marginBottom: 6 }}>
                Stacked impact · all three plays
              </div>
              <p style={{ fontSize: 14.5, color: 'var(--ink)', lineHeight: 1.6, fontWeight: 500, margin: 0, textWrap:'pretty', maxWidth: 720 }}>
                {obs ? D.scenarios.summary.observed : D.scenarios.summary.full}
              </p>
            </div>
            <button style={{ height: 40, padding: '0 18px', borderRadius: 999, background: 'var(--ink)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, fontFamily:'inherit', cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 8 }}>
              Build my quarter plan <Icon name="arrow-right" size={13} color="#fff"/>
            </button>
          </div>
        </Card>
      </Section>
    </div>
  );
}

function ScenarioCardV3({ scenario, index }) {
  // Find composite-score row for the hero arc
  const compRow = scenario.rows.find(r => /composite/i.test(r[0])) || scenario.rows[scenario.rows.length-1];
  const driverRows = scenario.rows.filter(r => r !== compRow);

  // Parse composite "today → after" as numbers if possible
  const todayN = parseInt(String(compRow[1]).replace(/[^\d]/g, ''), 10);
  const afterN = parseInt(String(compRow[2]).replace(/[^\d]/g, ''), 10);

  const flag = scenario.flagship;
  return (
    <Card padding={0} style={{
      overflow: 'hidden',
      borderColor: flag ? 'var(--accent)' : 'var(--border)',
      boxShadow: flag ? '0 0 0 3px rgba(1,102,255,0.08), 0 1px 0 0 rgba(11,12,16,0.04)' : null
    }}>
      {/* HEADER */}
      <div style={{
        padding:'22px 28px',
        borderBottom:'1px solid var(--border)',
        display:'grid',
        gridTemplateColumns:'1fr auto',
        gap: 18, alignItems:'center',
        background: flag ? 'linear-gradient(180deg, rgba(1,102,255,0.06), transparent)' : 'transparent'
      }}>
        <div style={{ display:'flex', gap: 16, alignItems:'flex-start' }}>
          <div style={{
            width:36, height:36, borderRadius:10,
            background: flag ? 'var(--accent)' : 'var(--ink)',
            color:'#fff', display:'inline-flex',
            alignItems:'center', justifyContent:'center',
            fontSize: 16, fontWeight: 600, flex:'none',
            fontVariantNumeric:'tabular-nums',
          }}>{index}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 6, flexWrap:'wrap' }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Scenario {String(index).padStart(2,'0')}
              </span>
              {flag && <TagChip tone="merchant">Flagship · biggest unlock</TagChip>}
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily:'var(--font-mono)' }}>
                {scenario.effort.toLowerCase()} effort · {scenario.effortDetail.toLowerCase()}
              </span>
            </div>
            <div style={{
              fontSize: 22, fontWeight: 600, color: 'var(--ink)',
              lineHeight: 1.25, letterSpacing: '-0.018em',
              maxWidth: 720, fontFamily:'var(--font-display)',
            }}>{scenario.title}</div>
          </div>
        </div>

        {/* HERO COMPOSITE LIFT — big before → after */}
        {!isNaN(todayN) && !isNaN(afterN) && (
          <div style={{ display:'flex', alignItems:'center', gap: 14, padding:'2px 6px' }}>
            <BeforeAfterScore today={todayN} after={afterN} delta={compRow[3]} flag={flag}/>
          </div>
        )}
      </div>

      {/* DRIVER BARS — visual replacement for Driver/Today/After/Δ table */}
      <div style={{ padding:'8px 28px 22px' }}>
        {driverRows.map((row, i) => (
          <DriverImpactRow key={i} row={row} flag={flag}/>
        ))}
      </div>
    </Card>
  );
}

/* Hero "before → after" composite lift, rendered as two stacked
   number tiles separated by an arrow + delta pill. */
function BeforeAfterScore({ today, after, delta, flag }) {
  return (
    <div style={{
      display:'inline-flex', alignItems:'center', gap: 10,
      padding:'10px 14px',
      background:'var(--canvas-soft)',
      border:'1px solid var(--border)',
      borderRadius: 14,
    }}>
      {/* today */}
      <div style={{ textAlign:'right' }}>
        <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing:'0.12em', color:'var(--text-muted)', textTransform:'uppercase' }}>Today</div>
        <div style={{
          fontSize: 28, fontWeight: 600, color:'var(--text-muted)',
          letterSpacing:'-0.025em', fontVariantNumeric:'tabular-nums',
          fontFamily:'var(--font-display)', lineHeight: 1,
        }}>{today}</div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap: 4 }}>
        <Icon name="arrow-right" size={14} color={flag ? 'var(--accent)' : 'var(--ink)'}/>
        <span style={{
          fontSize: 10, fontWeight: 700,
          color: flag ? 'var(--accent)' : 'var(--ink)',
          background: flag ? 'rgba(1,102,255,0.10)' : 'rgba(20,168,107,0.12)',
          padding:'1px 6px', borderRadius: 999, lineHeight: 1.4,
        }}>{delta}</span>
      </div>
      {/* after */}
      <div>
        <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing:'0.12em', color: flag ? 'var(--accent-ink)' : 'var(--visible-ink)', textTransform:'uppercase' }}>After fix</div>
        <div style={{
          fontSize: 28, fontWeight: 600,
          color: flag ? 'var(--accent)' : 'var(--ink)',
          letterSpacing:'-0.025em', fontVariantNumeric:'tabular-nums',
          fontFamily:'var(--font-display)', lineHeight: 1,
        }}>{after}</div>
      </div>
    </div>
  );
}

/* One driver row, rendered as: name + values + visual bar comparison.
   - Numeric drivers show a horizontal progress bar (current → projected).
   - Currency / non-numeric drivers show two value chips with arrow. */
function DriverImpactRow({ row, flag }) {
  const [name, today, after, delta] = row;
  const todayN = numericPart(today);
  const afterN = numericPart(after);
  const isNumeric = !isNaN(todayN) && !isNaN(afterN) && /\d/.test(String(today));
  const isPercent = /%/.test(String(today));
  const isCurrency = /\$/.test(String(today));

  // Determine bar scale
  let max = 100;
  if (isNumeric && !isPercent) max = Math.max(todayN, afterN) * 1.15;
  if (isPercent) max = 100;

  return (
    <div style={{
      display:'grid',
      gridTemplateColumns:'minmax(180px, 1.2fr) minmax(0, 2fr) auto',
      gap: 22, alignItems:'center',
      padding:'14px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      {/* Driver name */}
      <div style={{
        fontSize: 13.5, color: 'var(--ink)',
        letterSpacing:'-0.005em', fontWeight: 500,
      }}>{name}</div>

      {/* Visual: bars or chip pair */}
      {isNumeric && !isCurrency ? (
        <DriverBars todayN={todayN} afterN={afterN} max={max} todayLabel={today} afterLabel={after} flag={flag}/>
      ) : (
        <ValueChipPair today={today} after={after} flag={flag}/>
      )}

      {/* Delta */}
      <span style={{
        fontSize: 14, fontWeight: 700,
        color: flag ? 'var(--accent)' : 'var(--visible-ink)',
        fontVariantNumeric:'tabular-nums',
        whiteSpace:'nowrap',
        background: flag ? 'rgba(1,102,255,0.08)' : 'rgba(20,168,107,0.10)',
        padding:'4px 10px', borderRadius: 999,
        letterSpacing:'-0.005em',
      }}>{delta}</span>
    </div>
  );
}

function numericPart(v) {
  const m = String(v).match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
}

function DriverBars({ todayN, afterN, max, todayLabel, afterLabel, flag }) {
  const todayPct = Math.min(100, (todayN / max) * 100);
  const afterPct = Math.min(100, (afterN / max) * 100);
  const accent = flag ? 'var(--accent)' : 'var(--visible)';
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
      {/* Today bar */}
      <div style={{ display:'grid', gridTemplateColumns:'46px 1fr 60px', gap: 10, alignItems:'center' }}>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing:'0.08em', color:'var(--text-muted)', textTransform:'uppercase' }}>Today</span>
        <div style={{ height: 8, background:'var(--canvas-soft)', borderRadius: 999, overflow:'hidden', border:'1px solid var(--border)' }}>
          <div style={{
            width: `${todayPct}%`, height: '100%',
            background:'rgba(70,69,85,0.4)',
            borderRadius: 999,
          }}/>
        </div>
        <span style={{ fontSize: 12, fontWeight: 500, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums', fontFamily:'var(--font-mono)', letterSpacing:'-0.01em' }}>{todayLabel}</span>
      </div>
      {/* After bar */}
      <div style={{ display:'grid', gridTemplateColumns:'46px 1fr 60px', gap: 10, alignItems:'center' }}>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing:'0.08em', color: flag ? 'var(--accent-ink)' : 'var(--visible-ink)', textTransform:'uppercase' }}>After</span>
        <div style={{ height: 8, background:'var(--canvas-soft)', borderRadius: 999, overflow:'hidden', border:'1px solid var(--border)', position:'relative' }}>
          {/* gain segment behind */}
          <div style={{
            position:'absolute', left: 0, top: 0, bottom: 0,
            width: `${afterPct}%`,
            background:`linear-gradient(90deg, ${accent} 0%, ${accent} 100%)`,
            opacity: 0.85,
            borderRadius: 999,
          }}/>
        </div>
        <span style={{ fontSize: 12.5, fontWeight: 700, color:'var(--ink)', fontVariantNumeric:'tabular-nums', fontFamily:'var(--font-mono)', letterSpacing:'-0.01em' }}>{afterLabel}</span>
      </div>
    </div>
  );
}

function ValueChipPair({ today, after, flag }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
      <span style={{
        fontSize: 12.5, fontWeight: 500, color:'var(--text-muted)',
        background:'var(--canvas-soft)', border:'1px solid var(--border)',
        padding:'5px 10px', borderRadius: 8,
        fontFamily:'var(--font-mono)', letterSpacing:'-0.005em',
        fontVariantNumeric:'tabular-nums',
      }}>{today}</span>
      <Icon name="arrow-right" size={11} color="var(--text-muted)"/>
      <span style={{
        fontSize: 12.5, fontWeight: 700,
        color: flag ? 'var(--accent)' : 'var(--ink)',
        background: flag ? 'rgba(1,102,255,0.08)' : 'var(--surface)',
        border: flag ? '1px solid rgba(1,102,255,0.2)' : '1px solid var(--border)',
        padding:'5px 10px', borderRadius: 8,
        fontFamily:'var(--font-mono)', letterSpacing:'-0.005em',
        fontVariantNumeric:'tabular-nums',
      }}>{after}</span>
    </div>
  );
}


/* ============================================================
   RECOMMENDATIONS — list of opinionated cards, not a wide table
   ============================================================ */

function RecommendationsV3({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  const recs = obs ? D.recommendations.observed : D.recommendations.full;
  return (
    <div>
      <PageTitle
        eyebrow="Audit · queue"
        title="Recommendations"
        kicker={`${recs.length} ranked actions`}
        sub={obs
          ? 'Ranked by score uplift first, revenue second, effort third. In Observed mode, system connections rank highest because they unlock the largest portion of locked score.'
          : 'In Full mode, the queue shifts to optimization plays that compound on a measured baseline.'}/>

      <Section>
        <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
          {recs.map((r, i) => <RecCardV3 key={i} rec={r} index={i+1}/>)}
        </div>
      </Section>

      <Section eyebrow="Why this order?" title="The ranking logic">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { n: '01', title: 'Score uplift first', body: 'Sort by the dimension-weight × score-gap. The biggest gaps in the heaviest dimensions move the composite the most.' },
            { n: '02', title: 'Revenue impact second', body: 'Quantified $ impact in agent-driven channels. Locked-merchant metrics are conservatively estimated until integrated.' },
            { n: '03', title: 'Effort third', body: 'For ties, prefer the play your team can ship faster. Two low-effort wins compound faster than one slow one.' },
          ].map(rule => (
            <Card key={rule.n} padding={22}>
              <div style={{ fontSize: 28, fontWeight: 600, color: 'var(--accent)', letterSpacing: '-0.02em' }}>{rule.n}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginTop: 8, letterSpacing:'-0.01em' }}>{rule.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, textWrap:'pretty' }}>{rule.body}</div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

function RecCardV3({ rec, index }) {
  const [hover, setHover] = useStateSR(false);
  const tone = rec.priority === 'Critical' ? 'invisible' : rec.priority === 'High' ? 'partial' : 'visible';
  const toneColor = tone === 'invisible' ? 'var(--invisible)' : tone === 'partial' ? 'var(--partial)' : 'var(--visible)';
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position:'relative',
        background:'var(--surface)',
        border:'1px solid var(--border)',
        borderRadius: 14,
        padding: '18px 22px 18px 26px',
        display:'grid',
        gridTemplateColumns:'40px minmax(0, 1fr) auto',
        gap: 22,
        alignItems:'center',
        cursor:'pointer',
        transition:'background .15s ease, border-color .15s ease',
        backgroundColor: hover ? 'var(--canvas-soft)' : 'var(--surface)',
        overflow:'hidden',
      }}>
      {/* priority left edge */}
      <span style={{
        position:'absolute', left: 0, top: 0, bottom: 0, width: 4,
        background: toneColor,
      }}/>
      {/* numbered chip */}
      <span style={{
        width: 36, height: 36, borderRadius: 999,
        background:'var(--canvas-soft)', border:'1px solid var(--border)',
        display:'inline-flex', alignItems:'center', justifyContent:'center',
        fontSize: 13, fontWeight: 600, color:'var(--text-muted)',
        fontFamily:'var(--font-mono)', letterSpacing:'0.02em',
        fontVariantNumeric:'tabular-nums',
      }}>{String(index).padStart(2,'0')}</span>

      {/* TITLE BLOCK */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 5, flexWrap:'wrap' }}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap: 5,
            height: 22, padding:'0 9px', borderRadius: 6,
            background: tone === 'invisible' ? 'rgba(196,69,48,0.10)'
                      : tone === 'partial'   ? 'rgba(201,154,46,0.12)'
                      :                        'rgba(20,168,107,0.10)',
            color: tone === 'invisible' ? 'var(--invisible-ink)'
                 : tone === 'partial'   ? 'var(--partial-ink)'
                 :                        'var(--visible-ink)',
            fontSize: 10.5, fontWeight: 600, letterSpacing:'0.02em',
          }}>
            <span style={{ width:5, height:5, borderRadius:999, background:'currentColor' }}/>
            {rec.priority}
          </span>
          <span style={{
            fontSize: 10.5, fontFamily:'var(--font-mono)',
            color:'var(--text-muted)', letterSpacing:'0.04em',
          }}>{rec.dimension.toLowerCase()}</span>
        </div>
        <div style={{
          fontSize: 15.5, fontWeight: 600, color:'var(--ink)',
          letterSpacing:'-0.01em', lineHeight: 1.35,
        }}>{rec.fix}</div>
        <div style={{
          marginTop: 5,
          fontSize: 11.5, color:'var(--text-muted)',
          fontFamily:'var(--font-mono)', letterSpacing:'0.02em',
        }}>effort={rec.effort.toLowerCase()} · timeline={rec.timeline}</div>
      </div>

      {/* IMPACT TILES */}
      <div style={{ display:'flex', alignItems:'stretch', gap: 0, flex:'none' }}>
        <RecImpactTile label="Score Δ" value={rec.score} unit="pts" accent/>
        <div style={{ width: 1, background:'var(--border)' }}/>
        <RecImpactTileWide label="Revenue impact" value={rec.revenue}/>
        <Icon name="arrow-right" size={14} color={hover ? 'var(--accent)' : 'var(--text-faint)'} style={{ alignSelf:'center', marginLeft: 14 }}/>
      </div>
    </div>
  );
}

function RecImpactTile({ label, value, unit, accent }) {
  return (
    <div style={{
      padding:'4px 16px',
      display:'flex', flexDirection:'column', justifyContent:'center',
      minWidth: 96,
    }}>
      <span style={{
        fontSize: 9.5, fontWeight: 700, letterSpacing:'0.1em',
        color:'var(--text-muted)', textTransform:'uppercase',
      }}>{label}</span>
      <div style={{
        marginTop: 4,
        display:'flex', alignItems:'baseline', gap: 4,
      }}>
        <span style={{
          fontSize: 24, fontWeight: 600,
          color: accent ? 'var(--accent)' : 'var(--ink)',
          letterSpacing:'-0.025em',
          fontVariantNumeric:'tabular-nums', lineHeight: 1,
          fontFamily:'var(--font-display)',
        }}>{value}</span>
        {unit && <span style={{ fontSize: 11, color:'var(--text-muted)', letterSpacing:'-0.005em' }}>{unit}</span>}
      </div>
    </div>
  );
}

function RecImpactTileWide({ label, value }) {
  return (
    <div style={{
      padding:'4px 16px',
      display:'flex', flexDirection:'column', justifyContent:'center',
      maxWidth: 230,
    }}>
      <span style={{
        fontSize: 9.5, fontWeight: 700, letterSpacing:'0.1em',
        color:'var(--text-muted)', textTransform:'uppercase',
      }}>{label}</span>
      <span style={{
        marginTop: 4,
        fontSize: 13, fontWeight: 500, color:'var(--ink)',
        letterSpacing:'-0.005em', lineHeight: 1.35, textWrap:'pretty',
      }}>{value}</span>
    </div>
  );
}

window.ScenarioModelingV3 = ScenarioModelingV3;
window.RecommendationsV3 = RecommendationsV3;
