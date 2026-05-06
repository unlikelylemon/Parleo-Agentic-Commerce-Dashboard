// Pages v2: Share of Algorithm, Scenarios, Recommendations, Connections.

function ShareOfAlgorithmV2({ mode }) {
  const D = DATA;
  return (
    <div>
      <PageTitle
        eyebrow="Audit · always-on"
        title="Share of Algorithm"
        kicker="how often agents recommend you, and where"
        sub="Synthetic query monitoring, we run thousands of agent queries per week and score who appears, where, and how. Crawled, identical in Observed and Full mode."
        right={<span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', maxWidth: 320, textAlign:'right', lineHeight: 1.4 }}>{D.shareOfAlgorithm.methodology}</span>}/>

      <Section eyebrow="Headline metrics" title="Where Sephora stands across all monitored agents">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {D.shareOfAlgorithm.cards.map(c => (
            <Card key={c.metric} padding={0} style={{ overflow:'hidden' }}>
              <div style={{ height: 3, background: c.tone === 'invisible' ? 'var(--invisible)' : c.tone === 'partial' ? 'var(--partial)' : 'var(--visible)' }}></div>
              <div style={{ padding: 22 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{c.metric}</div>
                <div style={{ fontSize: 44, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.03em', marginTop: 10, fontVariantNumeric: 'tabular-nums' }}>{c.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{c.sub}</div>
                <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.competitor}</div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: c.tone === 'invisible' ? 'var(--invisible-ink)' : 'var(--text)', marginTop: 6, fontFamily:'var(--font-mono)' }}>{c.trend}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Platform breakdown" title="Share of voice by platform"
        sub="Stacked share of all merchant mentions in 75 shopping-intent queries, by agent platform.">
        <Card padding={26}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {D.shareOfAlgorithm.byPlatform.map(p => {
              const total = p.sephora + p.ulta + p.amazon + p.nordstrom;
              return (
                <div key={p.platform}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 7 }}>
                    <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{p.platform}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{total}% of mentions</span>
                  </div>
                  <div style={{ display: 'flex', height: 28, borderRadius: 7, overflow: 'hidden', boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.05)' }}>
                    <div style={{ width: `${p.sephora}%`, background: 'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:11, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{p.sephora}%</div>
                    <div style={{ width: `${p.ulta}%`, background: '#7C7A8B', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:11, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{p.ulta}%</div>
                    <div style={{ width: `${p.amazon}%`, background: '#3D3D4D', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:11, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{p.amazon}%</div>
                    <div style={{ width: `${p.nordstrom}%`, background: '#C8C4BD', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink)', fontSize:11, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{p.nordstrom}%</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 18, marginTop: 22, fontSize: 11.5, paddingTop: 16, borderTop:'1px solid var(--border)' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:7, color:'var(--accent-ink)', fontWeight: 600 }}><span style={{ width:10, height:10, borderRadius:3, background:'var(--accent)' }}></span>Sephora</span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:7, color:'var(--text)' }}><span style={{ width:10, height:10, borderRadius:3, background:'#7C7A8B' }}></span>Ulta</span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:7, color:'var(--text)' }}><span style={{ width:10, height:10, borderRadius:3, background:'#3D3D4D' }}></span>Amazon</span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:7, color:'var(--text)' }}><span style={{ width:10, height:10, borderRadius:3, background:'#C8C4BD' }}></span>Nordstrom</span>
          </div>
        </Card>
      </Section>

      <Section eyebrow="Mention quality" title="Strength of mention, not just count"
        sub="Primary recommendations are first/best mentions. A 22% share that is mostly neutral is worse than a 17% share that is mostly primary.">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 14 }}>
          {Object.entries(D.shareOfAlgorithm.strength).map(([name, s], i) => {
            const labels = ['Primary','Positive','Neutral','Negative'];
            const colors = ['var(--visible)','#5A8FE8','#9A98A4','var(--invisible)'];
            const values = [s.primary, s.positive, s.neutral, s.negative];
            const isMe = name === 'sephora';
            return (
              <Card key={name} padding={22} style={{ background: isMe ? 'rgba(1,102,255,0.025)' : 'var(--surface)', borderColor: isMe ? 'var(--accent)' : 'var(--border)' }}>
                <div style={{ display:'flex', alignItems:'center', gap: 9, marginBottom: 18 }}>
                  <BrandMark letter={name[0].toUpperCase()} color={isMe ? 'var(--accent)' : '#1A1A1F'} size={22}/>
                  <div style={{ fontSize:14, fontWeight:600, color:'var(--ink)', textTransform:'capitalize', letterSpacing:'-0.005em' }}>{name}</div>
                  {isMe && <span style={{ fontSize:9.5, color:'var(--accent)', letterSpacing:'0.1em', textTransform:'uppercase', fontWeight:700, padding:'2px 6px', borderRadius:4, background:'var(--accent-tint)' }}>YOU</span>}
                </div>
                <div style={{ display:'flex', height: 12, borderRadius:6, overflow:'hidden', marginBottom: 14, boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.05)' }}>
                  {values.map((v, j) => <div key={j} style={{ width: `${v}%`, background: colors[j] }}></div>)}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
                  {labels.map((l, j) => (
                    <div key={l} style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
                      <span style={{ display:'inline-flex', alignItems:'center', gap:7, color:'var(--text-muted)' }}><span style={{ width:8, height:8, borderRadius:2, background:colors[j] }}></span>{l}</span>
                      <span style={{ fontWeight: 700, color:'var(--ink)', fontVariantNumeric:'tabular-nums', fontSize: 12.5 }}>{values[j]}%</span>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Loss analysis" title="Where Sephora is losing"
        sub="Highest-volume queries where Sephora ranks below first, with diagnosis.">
        <Card padding={0}>
          <div style={{ padding: '12px 22px', display: 'grid', gridTemplateColumns: 'minmax(280px,2fr) 110px 130px minmax(260px,2fr)', gap: 14, fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
            <span>Query</span><span>Winner</span><span>Sephora rank</span><span>Why we lost</span>
          </div>
          {D.shareOfAlgorithm.losses.map((row, i) => (
            <div key={i} style={{ padding: '14px 22px', display: 'grid', gridTemplateColumns: 'minmax(280px,2fr) 110px 130px minmax(260px,2fr)', gap: 14, alignItems: 'center', borderBottom: i < D.shareOfAlgorithm.losses.length - 1 ? '1px solid var(--border)' : 'none', fontSize: 13.5 }}>
              <span style={{ color: 'var(--ink)', letterSpacing:'-0.005em' }}>{row[0]}</span>
              <span style={{ display: 'inline-flex', alignItems:'center', gap: 7 }}>
                <BrandMark letter={row[1][0]} color="#1A1A1F" size={18}/>
                <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{row[1]}</span>
              </span>
              <span style={{ fontSize: 12.5, color: row[2] === 'Not mentioned' ? 'var(--invisible-ink)' : row[2] === '1st' ? 'var(--visible-ink)' : 'var(--text-muted)', fontWeight: row[2] === 'Not mentioned' ? 700 : 500, fontFamily:'var(--font-mono)' }}>{row[2]}</span>
              <span style={{ color: 'var(--text)', fontSize: 13 }}>{row[3]}</span>
            </div>
          ))}
        </Card>
      </Section>
    </div>
  );
}

function ScenarioModelingV2({ mode }) {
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

      <div style={{ display:'grid', gridTemplateColumns:'1fr', gap: 16 }}>
        {scenarios.map((s, i) => <ScenarioCardV2 key={i} scenario={s} index={i+1}/>)}
      </div>

      <Section style={{ marginTop: 28 }}>
        <Card padding={0} style={{ overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: 0 }}>
            <div style={{ background: 'var(--ink)', color: '#F6F4EF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, letterSpacing: '-0.02em' }}>Σ</div>
            <div style={{ padding: '24px 28px', display:'flex', alignItems:'center', justifyContent: 'space-between', gap: 24, flexWrap:'wrap' }}>
              <div style={{ flex: 1, minWidth: 360 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-ink)', marginBottom: 6 }}>Stacked impact · all three plays</div>
                <p style={{ fontSize: 14.5, color: 'var(--ink)', lineHeight: 1.6, fontWeight: 500, margin: 0, textWrap:'pretty', maxWidth: 720 }}>{obs ? D.scenarios.summary.observed : D.scenarios.summary.full}</p>
              </div>
              <button style={{ height: 40, padding: '0 18px', borderRadius: 999, background: 'var(--ink)', color: '#F6F4EF', border: 'none', fontSize: 13, fontWeight: 600, fontFamily:'inherit', cursor: 'pointer', display:'inline-flex', alignItems:'center', gap: 8 }}>
                Build quarter plan <Icon name="arrow-right" size={13} color="#F6F4EF"/>
              </button>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}

function ScenarioCardV2({ scenario, index }) {
  return (
    <Card padding={0} style={{ overflow: 'hidden', borderColor: scenario.flagship ? 'var(--accent)' : 'var(--border)', boxShadow: scenario.flagship ? '0 0 0 3px rgba(1,102,255,0.08), 0 1px 0 0 rgba(11,12,16,0.04)' : null }}>
      <div style={{ padding: '22px 28px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 18, background: scenario.flagship ? 'linear-gradient(180deg, var(--accent-tint), transparent)' : 'transparent' }}>
        <div style={{ display:'flex', gap: 16, alignItems:'flex-start', flex: 1 }}>
          <div style={{ width:36, height:36, borderRadius:10, background: scenario.flagship ? 'var(--accent)' : 'var(--ink)', color:'#F6F4EF', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize: 18, fontWeight: 600, flex:'none' }}>{index}</div>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scenario {String(index).padStart(2,'0')}</span>
              {scenario.flagship && <TagChip tone="merchant">Flagship · biggest unlock</TagChip>}
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{scenario.effort} effort · {scenario.effortDetail}</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25, letterSpacing: '-0.018em', maxWidth: 720, fontFamily:'var(--font-display)' }}>{scenario.title}</div>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px,2fr) 1fr 1fr 1fr', gap: 0, padding: '12px 28px', fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
        <span>Driver</span><span>Today</span><span>After fix</span><span>Δ</span>
      </div>
      {scenario.rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(260px,2fr) 1fr 1fr 1fr', gap: 0, padding: '14px 28px', alignItems: 'center', borderBottom: i < scenario.rows.length - 1 ? '1px solid var(--border)' : 'none', fontSize: 13.5 }}>
          <span style={{ color: 'var(--text)', letterSpacing:'-0.005em' }}>{row[0]}</span>
          <span style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', fontFamily:'var(--font-mono)', fontSize: 12.5 }}>{row[1]}</span>
          <span style={{ color: 'var(--ink)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontFamily:'var(--font-mono)', fontSize: 13 }}>{row[2]}</span>
          <span style={{ color: 'var(--accent-ink)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontSize: 13.5 }}>{row[3]}</span>
        </div>
      ))}
    </Card>
  );
}

function RecommendationsV2({ mode }) {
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
        <Card padding={0}>
          <div style={{ padding: '12px 22px', display: 'grid', gridTemplateColumns: '32px 110px minmax(280px,2.4fr) minmax(180px,1.4fr) 90px minmax(180px,1.4fr) 90px 110px', gap: 14, fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
            <span>#</span><span>Priority</span><span>Recommendation</span><span>Dimension</span><span style={{ textAlign: 'right' }}>Score Δ</span><span>Revenue impact</span><span>Effort</span><span>Timeline</span>
          </div>
          {recs.map((r, i) => {
            const tone = r.priority === 'Critical' ? 'invisible' : r.priority === 'High' ? 'partial' : 'visible';
            return (
              <div key={i} style={{ padding: '16px 22px', display: 'grid', gridTemplateColumns: '32px 110px minmax(280px,2.4fr) minmax(180px,1.4fr) 90px minmax(180px,1.4fr) 90px 110px', gap: 14, alignItems: 'center', borderBottom: i < recs.length - 1 ? '1px solid var(--border)' : 'none', fontSize: 13 }}>
                <span style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--ink)', color:'#F6F4EF', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize: 11.5, fontWeight: 700, fontVariantNumeric:'tabular-nums' }}>{i+1}</span>
                <span><StatusChip status={tone} label={r.priority} size="sm"/></span>
                <span style={{ fontWeight: 600, color: 'var(--ink)', letterSpacing:'-0.005em' }}>{r.fix}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.dimension}</span>
                <span style={{ textAlign: 'right', fontWeight: 700, color: 'var(--accent-ink)', fontVariantNumeric: 'tabular-nums', fontSize: 14 }}>{r.score}</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink)', fontWeight: 500 }}>{r.revenue}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'lowercase', letterSpacing: '0.04em' }}>{r.effort}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'lowercase' }}>{r.timeline}</span>
              </div>
            );
          })}
        </Card>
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

function ConnectionsV2({ mode, onModeChange }) {
  const obs = mode === 'observed';
  const sources = [
    { name: 'Adobe Analytics', kind: 'Attribution', status: obs ? 'available' : 'connected', desc: 'Resolves agent-attributed orders + AOV; unlocks Deal Attribution score.', impact: '+11 pts ADPI · unlocks Agent-Attributed Revenue', icon: 'A' },
    { name: 'Google Analytics 4', kind: 'Attribution', status: obs ? 'available' : 'available', desc: 'Alternate path to attribution if Adobe is not in use.', impact: '+11 pts ADPI', icon: 'G' },
    { name: 'Beauty Insider (loyalty)', kind: 'Loyalty', status: obs ? 'available' : 'connected', desc: 'Tier pricing for Insider, VIB, Rouge surfaced live to authenticated agent sessions.', impact: '+15 pts ADPI · unlocks Personalization', icon: 'B' },
    { name: 'Salesforce Commerce Cloud', kind: 'Storefront', status: obs ? 'available' : 'connected', desc: 'Real-time product feed, inventory, pricing.', impact: 'Boosts Infrastructure & Visibility scores', icon: 'S' },
    { name: 'Promo Engine', kind: 'Promotions', status: 'available', desc: 'Pulls active promo metadata, conditions, and end dates for agent surfaces.', impact: '+8 pts Deal Visibility', icon: 'P' },
    { name: 'CDP (custom)', kind: 'Identity', status: 'available', desc: 'Resolves customer to loyalty tier across agent sessions.', impact: 'Required for full personalization', icon: 'C' },
  ];

  return (
    <div>
      <PageTitle
        eyebrow="Setup"
        title="Connections"
        kicker={obs ? 'unlock Full mode' : 'monitor data sources'}
        sub={obs
          ? 'Connecting your systems unlocks merchant-side dimensions and replaces estimated metrics with measured ones.'
          : 'All critical data sources are connected. Agent Commerce Score is operating in Full mode with live attribution.'}
        right={<div style={{ display:'flex', alignItems:'center', gap: 12 }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Currently viewing as</span>
          <ModePill mode={mode} onChange={onModeChange}/>
        </div>}/>

      {obs && (
        <Card padding={0} style={{ marginBottom: 22, overflow:'hidden' }}>
          <div style={{ padding: '24px 28px', background: 'linear-gradient(120deg, var(--accent-tint), transparent 60%)', borderLeft: '4px solid var(--accent)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap: 14 }}>
              <div style={{ width:32, height:32, borderRadius:9, background:'var(--accent)', display:'inline-flex', alignItems:'center', justifyContent:'center', flex:'none' }}>
                <Icon name="bolt" size={14} color="#fff"/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-ink)' }}>Why connect now</div>
                <div style={{ fontSize: 15, color: 'var(--ink)', marginTop: 8, lineHeight: 1.55, fontWeight: 500, maxWidth: 760, textWrap:'pretty' }}>
                  Two of your six dimensions are currently locked. Connecting attribution + loyalty unlocks +28 pts of measurable score and replaces the $180–340K Deal Leakage estimate with a precise, monitorable figure (typically &lt;$50K/qtr).
                </div>
                <div style={{ marginTop: 14 }}>
                  <button onClick={() => onModeChange('full')} style={{ height: 38, padding: '0 18px', borderRadius: 999, background: 'var(--ink)', color: '#F6F4EF', border: 'none', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', display:'inline-flex', alignItems:'center', gap: 8 }}>
                    Preview Full mode <Icon name="arrow-right" size={13} color="#F6F4EF"/>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      <Section eyebrow="Data sources" title="6 integrations">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {sources.map(s => (
            <Card key={s.name} padding={22} hoverable>
              <div style={{ display:'flex', alignItems:'flex-start', gap: 14 }}>
                <BrandMark letter={s.icon} color={s.status === 'connected' ? 'var(--visible)' : '#1A1A1F'} size={36}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', letterSpacing:'-0.005em' }}>{s.name}</div>
                    {s.status === 'connected'
                      ? <StatusChip status="visible" label="Connected" size="sm"/>
                      : <StatusChip status="invisible" label="Available" size="sm"/>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 3 }}>{s.kind}</div>
                  <div style={{ fontSize: 13, color: 'var(--text)', marginTop: 10, lineHeight: 1.5, textWrap:'pretty' }}>{s.desc}</div>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--accent-ink)', fontWeight: 600 }}>{s.impact}</span>
                    {s.status === 'available' && <button style={{ height: 28, padding: '0 12px', borderRadius: 999, background: 'var(--ink)', color: '#F6F4EF', border: 'none', fontSize: 11.5, fontWeight: 600, fontFamily: 'inherit', cursor:'pointer' }}>Connect</button>}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

window.ShareOfAlgorithmV2 = ShareOfAlgorithmV2;
window.ScenarioModelingV2 = ScenarioModelingV2;
window.RecommendationsV2 = RecommendationsV2;
window.ConnectionsV2 = ConnectionsV2;
