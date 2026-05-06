// Page: Overview v2, editorial hero with HeroGauge, dimension constellation, leakage spotlight, top recs.

function OverviewV2({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  const comp = obs ? D.composite.observed : D.composite.full;
  const ars  = obs ? D.ars.observed       : D.ars.full;
  const adpi = obs ? D.adpi.observed      : D.adpi.full;
  const leak = obs ? D.leakage.observed   : D.leakage.full;

  return (
    <div>
      {/* PAGE TITLE */}
      <PageTitle
        eyebrow={`Audit · ${DATA.merchant.dateRange}`}
        title="The Agent Commerce Score"
        kicker={obs ? 'observed' : 'full integration'}
        sub="A composite of two sub-scores. ARS measures whether you exist in agent commerce. ADPI measures whether you win once you do."
        right={<div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap: 8 }}>
          <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--text-muted)' }}>Trailing 6 months</span>
          <div style={{ width: 220 }}><Sparkline points={D.composite.history} height={56} color="var(--accent)" showLast/></div>
          <div style={{ display:'flex', justifyContent:'space-between', width:220, fontSize:10, color:'var(--text-faint)', fontFamily:'var(--font-mono)' }}>
            {D.composite.historyMonths.map(m => <span key={m}>{m}</span>)}
          </div>
        </div>}/>

      {/* HERO BLOCK */}
      <Section style={{ marginBottom: 40 }}>
        <Card padding={0} style={{ overflow:'hidden', position:'relative' }}>
          {/* background blueprint */}
          <div aria-hidden style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(70,69,85,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(70,69,85,0.035) 1px, transparent 1px)', backgroundSize:'32px 32px', pointerEvents:'none' }}></div>

          <div style={{ display:'grid', gridTemplateColumns:'minmax(560px,1.25fr) 1px 1fr', position:'relative' }}>

            {/* LEFT: gauge */}
            <div style={{ padding:'36px 40px 28px', position:'relative' }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                <TagChip tone={obs ? 'crawled' : 'merchant'}>{obs ? 'Cold audit · public data' : 'Full · all integrations active'}</TagChip>
                <span style={{ fontSize:11, color:'var(--text-faint)', fontFamily:'var(--font-mono)' }}>audit_id 4f7a–b32c</span>
              </div>
              <HeroGauge
                score={comp.score}
                industryAvg={D.composite.industryAvg}
                topQuartile={D.composite.topQuartile}
                grade={comp.grade}
                delta={comp.delta}
                deltaSub={obs ? 'pts vs prior month' : 'pts vs observed'}
              />
              <div style={{ display:'flex', gap: 28, marginTop: 8, fontSize: 12.5, color:'var(--text)', justifyContent:'center', flexWrap:'wrap' }}>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
                  <span style={{ width:8, height:8, borderRadius:999, background:'#6F6D7A' }}></span>
                  Industry avg <strong style={{ color:'var(--ink)', fontWeight:600 }}>{D.composite.industryAvg}</strong>
                </span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
                  <span style={{ width:8, height:8, borderRadius:999, background:'#1E1E2E' }}></span>
                  Top quartile <strong style={{ color:'var(--ink)', fontWeight:600 }}>{D.composite.topQuartile}</strong>
                </span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6, color:'var(--accent-ink)' }}>
                  <span style={{ width:8, height:8, borderRadius:999, background:'var(--accent)' }}></span>
                  Sephora <strong style={{ fontWeight:700 }}>{comp.score}</strong>
                </span>
              </div>
            </div>

            <div style={{ background:'var(--border)', width:1 }}></div>

            {/* RIGHT: composite breakdown, ARS over ADPI */}
            <div style={{ padding:'36px 40px 28px', display:'flex', flexDirection:'column', gap: 22, background:'linear-gradient(180deg, var(--surface) 0%, var(--canvas) 100%)' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--text-muted)', marginBottom: 6 }}>Composite breakdown</div>
                <div style={{ fontSize: 13, color:'var(--text-muted)', maxWidth: 360, lineHeight: 1.5 }}>Two sub-scores, six dimensions. Crawled dimensions populate from public data; merchant dimensions require integration.</div>
              </div>

              <SubScoreV2
                eyebrow="ARS · Agentic Readiness"
                question="Are you in the room?"
                score={ars.score} grade={ars.grade} delta={ars.delta} weight="50%"
                tone="visible"
                dims={[
                  { name:'Agent Infrastructure', score: obs ? D.dimensionsSnapshot[0].observed : D.dimensionsSnapshot[0].full, tag:'CRAWLED' },
                  { name:'Offer Integrity',      score: obs ? D.dimensionsSnapshot[1].observed : D.dimensionsSnapshot[1].full, tag:'CRAWLED' },
                ]}
              />

              <SubScoreV2
                eyebrow="ADPI · Deal Performance"
                question="Are you winning?"
                score={adpi.score} grade={adpi.grade} delta={adpi.delta} weight="50%"
                tone="invisible"
                note={adpi.label}
                dims={[
                  { name:'Deal Visibility',           score: obs ? D.dimensionsSnapshot[2].observed : D.dimensionsSnapshot[2].full, tag:'CRAWLED' },
                  { name:'Pricing Competitiveness',   score: obs ? D.dimensionsSnapshot[3].observed : D.dimensionsSnapshot[3].full, tag:'CRAWLED' },
                  { name:'Incentive Personalization', score: D.dimensionsSnapshot[4][obs?'observed':'full'], tag:'MERCHANT', locked: obs },
                  { name:'Deal Attribution',          score: D.dimensionsSnapshot[5][obs?'observed':'full'], tag:'MERCHANT', locked: obs },
                ]}
              />
            </div>
          </div>
        </Card>
      </Section>

      {/* DEAL LEAKAGE */}
      <Section eyebrow="The financial reality" title="Deal leakage spotlight"
        sub="Estimated revenue that did not compete in agent-driven purchase decisions in the trailing quarter.">
        <div style={{ display:'grid', gridTemplateColumns: mode === 'full' ? '1.55fr 1fr' : '1fr', gap: 16 }}>
          <Card padding={0} style={{ overflow:'hidden' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1.25fr 1fr', borderBottom:'1px solid var(--border)' }}>
              <div style={{ padding:'26px 30px', borderRight:'1px solid var(--border)', position:'relative' }}>
                <TagChip tone={obs ? 'crawled' : 'merchant'}>{leak.label}</TagChip>
                <div style={{ display:'flex', alignItems:'baseline', gap:10, marginTop:14 }}>
                  {obs ? (
                    <div style={{ fontSize:56, fontWeight:700, color:'var(--invisible-ink)', letterSpacing:'-0.04em', lineHeight:1, fontVariantNumeric:'tabular-nums' }}>
                      $<Counter value={180} fontSize={56} color="var(--invisible-ink)"/>
                      <span style={{ color:'var(--text-faint)', fontWeight:400, margin:'0 8px', fontSize:36 }}>–</span>
                      $<Counter value={340} fontSize={56} color="var(--invisible-ink)"/>K
                    </div>
                  ) : (
                    <div style={{ fontSize:72, fontWeight:700, color:'var(--invisible-ink)', letterSpacing:'-0.045em', lineHeight:1, fontVariantNumeric:'tabular-nums' }}>
                      $<Counter value={47} fontSize={72} color="var(--invisible-ink)"/>K
                    </div>
                  )}
                </div>
                <div style={{ fontSize:13, color:'var(--text-muted)', marginTop: 4 }}>per quarter</div>
                {!obs && <div style={{ marginTop:10 }}><Delta value="−75% to −85%" sub="vs estimated baseline" tone="visible"/></div>}
                <p style={{ fontSize:14, color:'var(--text)', marginTop:18, lineHeight:1.55, maxWidth:440 }}>
                  {obs
                    ? `${D.leakage.audited} active promotions audited. ${D.leakage.visible} fully visible to agents, ${D.leakage.partial} partial, ${D.leakage.invisible} invisible. Invisible promotions are not competing in any agent purchase decision regardless of how attractive they are.`
                    : 'Measured against actual agent-attributed conversions and AOV. The integration baseline replaces the estimated range with a precise, monitorable figure.'}
                </p>
                <div style={{ fontSize:11, color:'var(--text-faint)', marginTop:14, fontFamily:'var(--font-mono)' }}>
                  Methodology · {leak.methodology}
                </div>
              </div>

              <div style={{ padding:'26px 30px', display:'flex', flexDirection:'column', gap:14 }}>
                <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--text-muted)' }}>Promotion visibility · {D.leakage.audited} audited</div>

                {/* Stacked bar */}
                <div style={{ display:'flex', height: 36, borderRadius: 8, overflow:'hidden', boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.05)' }}>
                  <div style={{ width:`${D.leakage.visible/D.leakage.audited*100}%`, background:'var(--visible)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:13, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{D.leakage.visible}</div>
                  <div style={{ width:`${D.leakage.partial/D.leakage.audited*100}%`, background:'var(--partial)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:13, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{D.leakage.partial}</div>
                  <div style={{ width:`${D.leakage.invisible/D.leakage.audited*100}%`, background:'var(--invisible)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:13, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{D.leakage.invisible}</div>
                </div>

                {[
                  { label:'Visible to agents',  count:D.leakage.visible,   status:'visible',   note: 'In every channel agents read' },
                  { label:'Partial visibility', count:D.leakage.partial,   status:'partial',   note: 'Missing from ≥1 major platform' },
                  { label:'Invisible',          count:D.leakage.invisible, status:'invisible', note: 'Email/banner/auth-only' },
                ].map(r => (
                  <div key={r.label} style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <StatusDot status={r.status} size={9}/>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color:'var(--ink)' }}>{r.label}</div>
                      <div style={{ fontSize: 11.5, color:'var(--text-muted)' }}>{r.note}</div>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color:'var(--ink)', fontVariantNumeric:'tabular-nums', letterSpacing:'-0.02em' }}>{r.count}</div>
                  </div>
                ))}

                <div style={{ borderTop:'1px solid var(--border)', paddingTop:12, marginTop:4, display:'flex', justifyContent:'space-between', fontSize:11.5, color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>
                  <span>last scan 14 hr ago</span>
                  <span>cron · 6h cadence</span>
                </div>
              </div>
            </div>

            {/* trend strip */}
            <div style={{ padding:'16px 30px', display:'flex', alignItems:'center', gap: 22, background:'var(--canvas)' }}>
              <div style={{ fontSize:10.5, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--text-muted)' }}>Quarterly trend</div>
              <div style={{ display:'flex', alignItems:'center', gap: 16, flex:1 }}>
                {D.leakage.history.map((q, i) => (
                  <React.Fragment key={q.q}>
                    <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
                      <span style={{ fontSize:10.5, color:'var(--text-faint)', fontFamily:'var(--font-mono)' }}>{q.q}</span>
                      <span style={{ fontSize:13.5, fontWeight:600, color: i === D.leakage.history.length-1 ? 'var(--ink)' : 'var(--text-muted)', fontVariantNumeric:'tabular-nums', letterSpacing:'-0.01em' }}>
                        ${q.low}–${q.high}K
                      </span>
                    </div>
                    {i < D.leakage.history.length-1 && <Icon name="arrow-right" size={11} color="var(--text-faint)"/>}
                  </React.Fragment>
                ))}
              </div>
              <Delta value="↓ 38%" sub="vs Q4 2025" tone="visible" icon={false}/>
            </div>
          </Card>

          {mode === 'full' && (
            <Card selected padding={26}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                <span style={{ width:28, height:28, borderRadius:8, background:'var(--accent-tint)', display:'inline-flex', alignItems:'center', justifyContent:'center' }}><Icon name="sparkles" size={13} color="var(--accent)"/></span>
                <TagChip tone="merchant">Full mode unlock</TagChip>
              </div>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--accent-ink)' }}>Agent-Attributed Revenue</div>
              <div style={{ display:'flex', alignItems:'baseline', gap: 6, marginTop: 14 }}>
                <Counter value={1.2} format={(v) => `$${v.toFixed(1)}`} fontSize={72}/>
                <span style={{ fontSize:28, fontWeight:600, color:'var(--ink)', letterSpacing:'-0.02em' }}>M</span>
                <span style={{ fontSize:13, color:'var(--text-muted)', marginLeft: 8 }}>per quarter</span>
              </div>
              <div style={{ marginTop: 8 }}><Delta value="+18%" sub="MoM" tone="visible"/></div>
              <p style={{ fontSize: 13.5, color:'var(--text)', marginTop: 16, lineHeight:1.55 }}>
                Revenue tied directly to AI-agent-originated sessions across ChatGPT, Gemini, Perplexity and Copilot. This metric exists only when attribution is connected, it is the measurement baseline for every other improvement.
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 0, marginTop: 18, paddingTop: 16, borderTop:'1px solid var(--border)' }}>
                {[
                  { label:'Attributed orders', value:'4,212' },
                  { label:'AOV',               value:'$284'  },
                  { label:'Conversion',        value:'3.6%' },
                ].map((m, i) => (
                  <div key={m.label} style={{ paddingLeft: i ? 14 : 0, borderLeft: i ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ fontSize: 17, fontWeight: 700, color:'var(--ink)', letterSpacing:'-0.02em', fontVariantNumeric:'tabular-nums' }}>{m.value}</div>
                    <div style={{ fontSize: 10.5, color:'var(--text-muted)', marginTop: 3, letterSpacing:'0.06em', textTransform:'uppercase', fontWeight:600 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </Section>

      {/* DIMENSION SNAPSHOT, three across */}
      <Section eyebrow="The six dimensions" title="Dimension snapshot"
        sub="Two ARS dimensions and four ADPI dimensions. Crawled dimensions populate immediately; merchant dimensions require integration.">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 14 }}>
          {D.dimensionsSnapshot.map(d => {
            const score = obs ? d.observed : d.full;
            return <DimensionTileV2 key={d.name} dim={d} score={score} fullScore={d.full}/>;
          })}
        </div>
      </Section>

      {/* TOP RECS */}
      <Section eyebrow="Top recommendations" title="Three highest-impact actions this period"
        sub={obs ? 'In Observed mode, system connections rank highest because they unlock the largest portion of locked score.' : 'In Full mode, the queue shifts to optimization plays that compound on a measured baseline.'}
        right={<button style={{ height: 32, padding: '0 14px', borderRadius: 999, border: '1px solid var(--border)', background: 'var(--surface)', display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 600, color: 'var(--ink)', fontFamily: 'inherit', cursor: 'pointer' }}>View all {(obs ? D.recommendations.observed : D.recommendations.full).length} <Icon name="arrow-right" size={12}/></button>}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 14 }}>
          {(obs ? D.recommendations.observed : D.recommendations.full).slice(0,3).map((r, i) => (
            <RecCardV2 key={i} rec={r} index={i+1}/>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SubScoreV2({ eyebrow, question, score, grade, delta, weight, tone, dims, note }) {
  return (
    <div>
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap: 12, marginBottom: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--accent-ink)' }}>{eyebrow}</div>
          <div style={{ fontSize: 18, color:'var(--ink)', marginTop: 4, lineHeight: 1.2, letterSpacing:'-0.01em' }}>"{question}"</div>
        </div>
        <div style={{ display:'flex', alignItems:'baseline', gap: 8, flex: 'none' }}>
          <div style={{ fontSize: 44, fontWeight: 700, color:'var(--ink)', letterSpacing:'-0.035em', lineHeight: 1, fontVariantNumeric:'tabular-nums' }}>{score}</div>
          <GradePill grade={grade} tone={gradeTone(score)}/>
        </div>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 10, fontSize: 11.5 }}>
        <Delta value={delta} sub="pts"/>
        <span style={{ color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>weight {weight}</span>
      </div>
      {note && <div style={{ fontSize:12, color:'var(--text-muted)', marginBottom: 10, lineHeight:1.45 }}>{note}</div>}
      <div style={{ display:'flex', flexDirection:'column', gap: 7 }}>
        {dims.map(d => (
          <div key={d.name} style={{ display:'grid', gridTemplateColumns:'14px 1fr 56px 32px', gap: 10, alignItems:'center', fontSize: 12 }}>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: d.tag === 'CRAWLED' ? 'var(--text-muted)' : 'var(--accent-ink)', letterSpacing:'0.08em' }}>{d.tag === 'CRAWLED' ? 'C' : 'M'}</span>
            <span style={{ color: d.locked ? 'var(--text-faint)' : 'var(--text)', display:'inline-flex', alignItems:'center', gap: 6 }}>
              {d.name}
              {d.locked && <Icon name="lock" size={10} color="var(--text-faint)"/>}
            </span>
            <ScoreBar value={d.locked ? 0 : d.score} tone={d.locked ? 'invisible' : gradeTone(d.score)} height={4}/>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: d.locked ? 'var(--text-faint)' : 'var(--ink)', textAlign:'right', fontVariantNumeric:'tabular-nums' }}>{d.locked ? '—' : d.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DimensionTileV2({ dim, score, fullScore }) {
  const locked = score == null;
  const tone = locked ? 'locked' : gradeTone(score);
  return (
    <Card padding={0} hoverable style={{ position:'relative', overflow: 'hidden', minHeight: 168, display:'flex', flexDirection:'column' }}>
      {/* Accent bar */}
      <div style={{ height: 3, background: locked ? 'var(--text-faint)' : tone === 'invisible' ? 'var(--invisible)' : tone === 'partial' ? 'var(--partial)' : 'var(--visible)' }}></div>

      <div style={{ padding: '18px 20px', flex: 1, display:'flex', flexDirection:'column' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
          <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
            <TagChip tone={dim.tag === 'CRAWLED' ? 'neutral' : 'merchant'}>{dim.tag}</TagChip>
            <span style={{ fontSize:10.5, color:'var(--text-faint)', fontFamily:'var(--font-mono)' }}>{dim.parent}</span>
          </div>
          {!locked && <StatusDot status={dim.status} size={7} pulse={dim.status === 'invisible'}/>}
        </div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color:'var(--ink)', letterSpacing:'-0.01em', lineHeight: 1.25 }}>{dim.name}</div>

        {locked ? (
          <div style={{ marginTop: 'auto', paddingTop: 14, borderTop:'1px dashed var(--border-strong)', display:'flex', alignItems:'center', gap: 10 }}>
            <Icon name="lock" size={14} color="var(--text-muted)"/>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color:'var(--text)' }}>Locked</div>
              <div style={{ fontSize: 11, color:'var(--text-faint)' }}>{dim.lockedReason} · would unlock {fullScore}</div>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 'auto' }}>
            <div style={{ display:'flex', alignItems:'baseline', gap: 8, marginTop: 14 }}>
              <Counter value={score} fontSize={40}/>
              <GradePill grade={gradeOf(score)} tone={gradeTone(score)} size="sm"/>
            </div>
            <div style={{ marginTop: 12 }}><ScoreBar value={score} height={5}/></div>
          </div>
        )}
      </div>
    </Card>
  );
}

function RecCardV2({ rec, index }) {
  const tone = rec.priority === 'Critical' ? 'invisible' : rec.priority === 'High' ? 'partial' : 'visible';
  return (
    <Card padding={0} hoverable style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <div style={{ height: 3, background: tone === 'invisible' ? 'var(--invisible)' : tone === 'partial' ? 'var(--partial)' : 'var(--visible)' }}></div>
      <div style={{ padding: 20, display:'flex', flexDirection:'column', gap:12, flex:1 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:24, height:24, borderRadius:7, background:'var(--ink)', color:'#F4F2EF', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:11.5, fontWeight:700, fontVariantNumeric:'tabular-nums' }}>{index}</div>
            <StatusChip status={tone} label={rec.priority}/>
          </div>
          <span style={{ fontSize:10.5, color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>effort · {rec.effort}</span>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color:'var(--ink)', letterSpacing:'-0.01em', lineHeight: 1.35 }}>{rec.fix}</div>
        <div style={{ fontSize: 11.5, color:'var(--text-muted)', display:'inline-flex', alignItems:'center', gap: 6 }}>
          <Icon name="circle-dot" size={10} color="var(--text-muted)"/>
          {rec.dimension}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12, marginTop:'auto', paddingTop:14, borderTop:'1px solid var(--border)' }}>
          <div>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)' }}>Score</div>
            <div style={{ fontSize: 20, fontWeight: 700, color:'var(--accent)', letterSpacing:'-0.02em', fontVariantNumeric:'tabular-nums', marginTop: 3 }}>{rec.score}<span style={{ fontSize:13, color:'var(--text-muted)', fontWeight:500, marginLeft:3 }}>pts</span></div>
          </div>
          <div>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)' }}>Revenue</div>
            <div style={{ fontSize: 13, fontWeight: 600, color:'var(--ink)', marginTop: 3, letterSpacing:'-0.005em' }}>{rec.revenue}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

window.OverviewV2 = OverviewV2;
