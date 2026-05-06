// Pages v2: Readiness, Deal Performance, Competitive Intel, refreshed with editorial titles, animations, product tiles.

function ReadinessV2({ mode }) {
  const D = DATA;
  const ars = mode === 'observed' ? D.ars.observed : D.ars.full;
  return (
    <div>
      <PageTitle
        eyebrow="Audit · ARS deep-dive"
        title="Readiness"
        kicker="are you in the room?"
        sub="ARS is the foundational layer. It tells you whether the basic infrastructure is in place for AI agents to discover your store, products, and offers. Both ARS dimensions are fully crawlable, so this score is identical in Observed and Full mode."/>

      <ScoreHeaderV2
        eyebrow="Agentic Readiness Score"
        score={ars.score} grade={ars.grade} delta={ars.delta}
        industryAvg={D.ars.industryAvg} topQuartile={D.ars.topQuartile}
        question="Are you in the room?"
        narrative="Two crawled dimensions: Agent Infrastructure (the technical foundation) and Offer Integrity (whether what agents see is trustworthy). Both can be raised without any merchant integration."
        tag="Crawled · 100% available cold"/>

      <DimensionDeepDiveV2
        eyebrow="ARS · Dimension 1"
        title="Agent Infrastructure"
        score={D.ars.infrastructure.score}
        weight="55% of ARS"
        intent="The technical foundation that allows agents to access your products and offers."
        whatLow="Agents cannot reliably access your catalog or offers. You are effectively invisible to agent-driven shopping workflows."
        metrics={D.ars.infrastructure.metrics}/>

      <DimensionDeepDiveV2
        eyebrow="ARS · Dimension 2"
        title="Offer Integrity"
        score={D.ars.integrity.score}
        weight="45% of ARS"
        intent="Whether your publicly visible offer data is accurate, current, and trustworthy enough for agents to act on with confidence."
        whatLow="Even when an agent finds you, it learns over time that your offer data is unreliable and deprioritizes you. Integrity failures compound."
        metrics={D.ars.integrity.metrics}/>
    </div>
  );
}

function DealPerformanceV2({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  const adpi = obs ? D.adpi.observed : D.adpi.full;

  return (
    <div>
      <PageTitle
        eyebrow="Audit · ADPI deep-dive"
        title="Deal Performance"
        kicker="are you winning?"
        sub="ADPI is our differentiated score. No one else is scoring merchants on how well their deals travel through agent workflows. A merchant can have decent readiness but terrible deal performance, that gap is the whole point."/>

      <ScoreHeaderV2
        eyebrow="Agent Deal Performance Index"
        score={adpi.score} grade={adpi.grade} delta={adpi.delta}
        industryAvg={D.adpi.industryAvg} topQuartile={D.adpi.topQuartile}
        question="Are you winning?"
        narrative="Four dimensions covering visibility, pricing, personalization, and attribution. Two are crawled; two require merchant integration."
        tag={adpi.label}
        tone={obs ? 'partial' : 'visible'}/>

      <DimensionDeepDiveV2
        eyebrow="ADPI · Dimension 1"
        title="Deal Visibility"
        score={D.adpi.visibility.score}
        weight="20% of ADPI"
        intent="Whether agents can see your promotions and offers at all, across all relevant agent touchpoints."
        whatLow="You are running promotions that agents cannot see or act on. A promotion that lives only in an email banner does not exist in agent commerce."
        metrics={D.adpi.visibility.metrics}
        callout={D.adpi.visibility.callout}/>

      <DimensionDeepDiveV2
        eyebrow="ADPI · Dimension 2"
        title="Pricing Competitiveness"
        score={D.adpi.pricing.score}
        weight="20% of ADPI"
        intent="How your net price compares to competitors when an agent runs a real-time price comparison after applying all visible promotions."
        whatLow="You are losing agent comparisons on price, often without knowing it. A 20% promo agents cannot see is worse than a 12% promo they can."
        metrics={D.adpi.pricing.metrics}
        rightAside={<NetPriceRankV2 rank={D.adpi.pricing.rank}/>}/>

      <PersonalizationPanelV2 mode={mode}/>
      <AttributionPanelV2 mode={mode}/>

      <Section eyebrow="Promotion-by-promotion" title="Active promotions visibility"
        sub="Every active crawlable promotion, classified by agent platform. The invisible rows are deal leakage in human-readable form.">
        <PromotionsTableV2 rows={D.promotions}/>
      </Section>
    </div>
  );
}

function ScoreHeaderV2({ eyebrow, score, grade, delta, industryAvg, topQuartile, question, narrative, tag, tone }) {
  return (
    <Section style={{ marginBottom: 32 }}>
      <Card padding={0} style={{ overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          <div style={{ padding: '32px 36px', borderRight: '1px solid var(--border)', position:'relative' }}>
            <div aria-hidden style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(70,69,85,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(70,69,85,0.03) 1px, transparent 1px)', backgroundSize:'24px 24px', pointerEvents:'none' }}></div>
            <div style={{ position:'relative' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-ink)' }}>{eyebrow}</div>
              <div style={{ fontSize: 28, color:'var(--ink)', marginTop: 8, letterSpacing:'-0.012em', fontWeight: 400 }}>"{question}"</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 22 }}>
                <Counter value={score} fontSize={96}/>
                <GradePill grade={grade} tone={gradeTone(score)} size="lg"/>
                <Delta value={delta} sub="pts vs prior month"/>
              </div>
              <div style={{ display: 'flex', gap: 22, marginTop: 18, fontSize: 12.5 }}>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6, color:'var(--text-muted)' }}>
                  <span style={{ width:8, height:8, borderRadius:999, background:'#9A98A4' }}></span>
                  Industry avg <strong style={{ color:'var(--ink)', fontWeight:600 }}>{industryAvg}</strong>
                </span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6, color:'var(--text-muted)' }}>
                  <span style={{ width:8, height:8, borderRadius:999, background:'#1E1E2E' }}></span>
                  Top quartile <strong style={{ color:'var(--ink)', fontWeight:600 }}>{topQuartile}</strong>
                </span>
              </div>
              <div style={{ marginTop: 22 }}>
                <div style={{ position: 'relative', height: 8, background: 'var(--canvas-soft)', borderRadius: 999 }}>
                  <div style={{ position: 'absolute', left: `${industryAvg}%`, top: -5, width: 1.5, height: 18, background: '#9A98A4' }}></div>
                  <div style={{ position: 'absolute', left: `${topQuartile}%`, top: -5, width: 1.5, height: 18, background: '#1E1E2E' }}></div>
                  <div style={{ width: `${score}%`, height: '100%', background: 'var(--accent)', borderRadius: 999, transition:'width .8s ease' }}></div>
                  <div style={{ position:'absolute', left:`calc(${score}% - 7px)`, top:-3, width:14, height:14, borderRadius:999, background:'var(--accent)', boxShadow:'0 0 0 4px rgba(1,102,255,0.18), 0 1px 2px rgba(0,0,0,0.2)' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--canvas)', justifyContent:'center' }}>
            {tag && <TagChip tone={tone === 'partial' ? 'neutral' : 'merchant'}>{tag}</TagChip>}
            <p style={{ fontSize: 15, color: 'var(--text)', margin: 0, lineHeight: 1.6, maxWidth: 480, textWrap:'pretty' }}>{narrative}</p>
          </div>
        </div>
      </Card>
    </Section>
  );
}

function DimensionDeepDiveV2({ eyebrow, title, score, weight, intent, whatLow, metrics, callout, rightAside }) {
  return (
    <Section eyebrow={eyebrow} title={title}
      right={<div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{weight}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Counter value={score} fontSize={36}/>
          <GradePill grade={gradeOf(score)} tone={gradeTone(score)}/>
        </div>
      </div>}>
      <div style={{ display: 'grid', gridTemplateColumns: rightAside ? '1.6fr 1fr' : '1fr', gap: 16 }}>
        <Card padding={0}>
          <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.55, maxWidth: 720, textWrap:'pretty' }}>{intent}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.55, maxWidth: 720 }}>
              <strong style={{ color: 'var(--invisible-ink)', fontWeight: 700, fontSize:11, letterSpacing:'0.1em', textTransform:'uppercase', marginRight: 8 }}>What a low score means</strong>
              {whatLow}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 56px 130px 120px', gap: 18, padding: '12px 22px', fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
            <span>Metric</span><span>Observation</span><span style={{ textAlign: 'right' }}>Score</span><span></span><span>Status</span>
          </div>
          {metrics.map((m, i) => <MetricRow key={i} {...m}/>)}
          {callout && (
            <div style={{ padding: '20px 24px', display: 'flex', gap: 14, alignItems: 'flex-start', background: 'var(--invisible-bg)', borderLeft: '3px solid var(--invisible)' }}>
              <Icon name="alert-triangle" size={16} color="var(--invisible-ink)" style={{ marginTop: 2 }}/>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--invisible-ink)', marginBottom: 5 }}>Score killer</div>
                <div style={{ fontSize: 13.5, color: 'var(--invisible-ink)', lineHeight: 1.55, fontWeight: 500, textWrap:'pretty' }}>{callout}</div>
              </div>
            </div>
          )}
        </Card>
        {rightAside}
      </div>
    </Section>
  );
}

function NetPriceRankV2({ rank }) {
  return (
    <Card padding={22}>
      <CardHead eyebrow="Net price rank" title="After all visible promos"/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {rank.map(r => (
          <div key={r.merchant}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
              <span style={{ fontWeight: r.self ? 700 : 500, color: r.self ? 'var(--accent-ink)' : 'var(--ink)', display:'inline-flex', alignItems:'center', gap: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily:'var(--font-mono)' }}>#{r.rank}</span>
                {r.merchant}
                {r.self && <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--accent)', padding:'2px 6px', borderRadius:4, background:'var(--accent-tint)' }}>YOU</span>}
              </span>
              <span style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', fontFamily:'var(--font-mono)', fontSize: 11.5 }}>idx {(r.value/100).toFixed(2)}</span>
            </div>
            <ScoreBar value={r.value} tone={r.self ? 'blue' : null} height={9}/>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)', fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.55 }}>
        Index reflects net-price ranking when an agent compares this category against the visible promo set.
      </div>
    </Card>
  );
}

function PersonalizationPanelV2({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  return (
    <Section eyebrow="ADPI · Dimension 3" title="Incentive Personalization"
      right={obs
        ? <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>25% of ADPI · highest weight</span>
        : <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>25% of ADPI</span>
            <Counter value={D.adpi.personalization.score} fontSize={36}/>
            <GradePill grade={gradeOf(D.adpi.personalization.score)} tone="visible"/>
          </div>}>
      {obs ? (
        <LockOverlay
          dimensionName="Beauty Insider · 34M+ members detected"
          title="Your loyalty program exists. Your loyalty pricing does not, to agents."
          body={D.adpi.personalization.lockedNarrative}
          cta={D.adpi.personalization.cta}
          footnote="Average integration: 2–3 weeks · 5 implementations completed by Parleo this quarter"/>
      ) : (
        <Card padding={0}>
          <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
            <div style={{ flex: 1, fontSize: 14, color: 'var(--text)', lineHeight: 1.55, textWrap:'pretty' }}>
              Your loyalty platform is connected. Beauty Insider tier pricing now surfaces in real time to agents that authenticate the customer's session, Rouge members receive Rouge prices in agent answers.
            </div>
            <TagChip tone="merchant">Connected · loyalty.parleo.io</TagChip>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 56px 130px 120px', gap: 18, padding: '12px 22px', fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
            <span>Metric</span><span>Observation</span><span style={{ textAlign: 'right' }}>Score</span><span></span><span>Status</span>
          </div>
          {D.adpi.personalization.metrics.map((m, i) => <MetricRow key={i} {...m}/>)}
        </Card>
      )}
    </Section>
  );
}

function AttributionPanelV2({ mode }) {
  const D = DATA;
  const obs = mode === 'observed';
  return (
    <Section eyebrow="ADPI · Dimension 4" title="Deal Attribution"
      right={obs
        ? <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>15% of ADPI</span>
        : <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>15% of ADPI</span>
            <Counter value={D.adpi.attribution.score} fontSize={36}/>
            <GradePill grade={gradeOf(D.adpi.attribution.score)} tone="visible"/>
          </div>}>
      {obs ? (
        <LockOverlay
          dimensionName="Recommended first integration"
          title="You cannot improve what you cannot measure."
          body={D.adpi.attribution.lockedNarrative}
          cta={D.adpi.attribution.cta}
          footnote="Connect Adobe Analytics, GA4, or any source via the Connections page."/>
      ) : (
        <Card padding={0}>
          <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
            <div style={{ flex: 1, fontSize: 14, color: 'var(--text)', lineHeight: 1.55 }}>
              Attribution is connected. Every agent-originated session is now identifiable in your analytics, with promo-level lift broken out by platform.
            </div>
            <TagChip tone="merchant">Connected · GA4</TagChip>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 56px 130px 120px', gap: 18, padding: '12px 22px', fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
            <span>Metric</span><span>Observation</span><span style={{ textAlign: 'right' }}>Score</span><span></span><span>Status</span>
          </div>
          {D.adpi.attribution.metrics.map((m, i) => <MetricRow key={i} {...m}/>)}
        </Card>
      )}
    </Section>
  );
}

function PromotionsTableV2({ rows }) {
  const platforms = ['ChatGPT','Gemini','Perplexity','Copilot','G. Shop'];
  return (
    <Card padding={0} style={{ overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,2.4fr) 110px repeat(5, 1fr) 130px minmax(180px,1.4fr)', gap: 0, padding: '12px 22px', fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', background: 'var(--canvas)' }}>
        <span>Promotion</span>
        <span>Type</span>
        {platforms.map(p => <span key={p} style={{ textAlign: 'center' }}>{p}</span>)}
        <span>Status</span>
        <span>Issue</span>
      </div>
      {rows.map((row, i) => {
        const [promo, type, cells, status, issue] = row;
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,2.4fr) 110px repeat(5, 1fr) 130px minmax(180px,1.4fr)', gap: 0, padding: '14px 22px', fontSize: 13.5, alignItems: 'center', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', color: 'var(--ink)', transition:'background .15s ease' }}>
            <span style={{ fontWeight: 500, letterSpacing:'-0.005em' }}>{promo}</span>
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{type}</span>
            {cells.map((c, j) => (
              <span key={j} style={{ textAlign: 'center' }}>
                {c === 'v'
                  ? <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:22, height:22, borderRadius:999, background:'var(--visible-bg)' }}><Icon name="check" size={12} color="var(--visible)"/></span>
                  : <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:22, height:22, borderRadius:999, background:'var(--invisible-bg)' }}><Icon name="x" size={11} color="var(--invisible)"/></span>}
              </span>
            ))}
            <span><StatusChip status={status} size="sm"/></span>
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{issue}</span>
          </div>
        );
      })}
    </Card>
  );
}

// ── COMPETITIVE INTEL with product tiles
function CompetitiveIntelV2({ mode }) {
  const D = DATA;
  return (
    <div>
      <PageTitle
        eyebrow="Audit · always-on"
        title="Competitive Intel"
        kicker="vs Ulta, Amazon, Nordstrom"
        sub="Net pricing, deal-visibility heatmap, and pricing health vs your three biggest peers and six monitored competitors. Crawled, identical in Observed and Full mode."
        right={<div style={{ display:'flex', gap: 8 }}>
          {[
            ['U','Ulta','#7C7A8B'],
            ['A','Amazon','#3D3D4D'],
            ['N','Nordstrom','#C8C4BD'],
          ].map(([l,name,c]) => (
            <span key={name} style={{ display:'inline-flex', alignItems:'center', gap: 8, padding: '6px 12px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12, fontWeight: 600, color:'var(--ink)' }}>
              <BrandMark letter={l} color={c} size={18}/>
              {name}
            </span>
          ))}
          <span style={{ display:'inline-flex', alignItems:'center', gap: 6, padding:'6px 12px', fontSize: 11.5, color: 'var(--text-muted)' }}>+ 6 monitored peers</span>
        </div>}/>

      {/* SKU Comparison */}
      <Section eyebrow="SKU price comparison" title="20 tracked SKUs · showing 8"
        sub="Sephora's listed and net prices vs Ulta, Amazon, and Nordstrom. The Net Winner column reflects what an agent actually sees.">
        <Card padding={0} style={{ overflow:'hidden' }}>
          <div style={{ display:'grid', gridTemplateColumns:'minmax(320px,2.4fr) 88px 88px 88px 88px 88px 110px minmax(200px,1.6fr)', gap:0, padding:'12px 22px', fontSize:10, fontWeight:700, letterSpacing:'0.13em', textTransform:'uppercase', color:'var(--text-muted)', borderBottom:'1px solid var(--border)', background:'var(--canvas)' }}>
            <span>Product</span>
            <span style={{ textAlign:'right' }}>Sephora</span>
            <span style={{ textAlign:'right' }}>Sephora<br/>net</span>
            <span style={{ textAlign:'right' }}>Ulta</span>
            <span style={{ textAlign:'right' }}>Amazon</span>
            <span style={{ textAlign:'right' }}>Nordstrom</span>
            <span>Winner</span>
            <span>Why</span>
          </div>
          {D.skuPriceCompare.map((row, i) => {
            const [name, list, sephNet, ulta, amazon, nords, winner, why] = row;
            const fmt = (v) => v == null ? '—' : `$${v.toFixed(2)}`;
            const meta = SKU_META[i] || { kind:'bottle', color:'plain' };
            return (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'minmax(320px,2.4fr) 88px 88px 88px 88px 88px 110px minmax(200px,1.6fr)', gap:0, padding:'14px 22px', fontSize:13, alignItems:'center', borderBottom: i < D.skuPriceCompare.length-1 ? '1px solid var(--border)' : 'none' }}>
                <span style={{ display:'inline-flex', alignItems:'center', gap: 12 }}>
                  <ProductTile name={name} kind={meta.kind} color={meta.color}/>
                  <span style={{ display:'flex', flexDirection:'column' }}>
                    <span style={{ fontWeight:600, color:'var(--ink)', letterSpacing:'-0.005em' }}>{name}</span>
                    <span style={{ fontSize:11, color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{meta.brand}</span>
                  </span>
                </span>
                <span style={{ textAlign:'right', color:'var(--text-muted)', fontVariantNumeric:'tabular-nums', textDecoration: list !== sephNet ? 'line-through' : 'none' }}>{fmt(list)}</span>
                <span style={{ textAlign:'right', fontWeight:700, color:'var(--ink)', fontVariantNumeric:'tabular-nums' }}>{fmt(sephNet)}</span>
                {[ulta, amazon, nords].map((v, j) => {
                  const win = winner === ['Ulta','Amazon','Nordstrom'][j];
                  return <span key={j} style={{ textAlign:'right', fontVariantNumeric:'tabular-nums', fontWeight: win ? 700 : 500, color: win ? 'var(--invisible-ink)' : 'var(--text)', position:'relative' }}>
                    {win && <span style={{ position:'absolute', right:'-4px', top:'50%', transform:'translateY(-50%)', width: 4, height: 22, background:'var(--invisible)', borderRadius: 2 }}></span>}
                    {fmt(v)}
                  </span>;
                })}
                <span><StatusChip status={winner === 'Tie' ? 'partial' : winner === 'Sephora' ? 'visible' : 'invisible'} label={winner} size="sm"/></span>
                <span style={{ fontSize:11.5, color:'var(--text-muted)' }}>{why}</span>
              </div>
            );
          })}
        </Card>
        <Card padding={20} style={{ marginTop:14, background:'var(--accent-tint)', borderColor:'transparent' }}>
          <div style={{ display:'flex', gap:14, alignItems:'flex-start' }}>
            <div style={{ width:32, height:32, borderRadius:9, background:'var(--accent)', display:'inline-flex', alignItems:'center', justifyContent:'center', flex:'none' }}>
              <Icon name="bolt" size={14} color="#fff"/>
            </div>
            <div>
              <div style={{ fontSize:10.5, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--accent-ink)', marginBottom: 4 }}>The pattern</div>
              <div style={{ fontSize:14, color:'var(--accent-ink)', lineHeight:1.55, fontWeight:500, textWrap:'pretty' }}>
                Sephora has comparable or better incentives than Ulta on 6 of these 8 SKUs (Rouge 20%, GWP, loyalty points). But agents cannot see them, so Ulta and Amazon win the comparison.
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* Visibility heatmap */}
      <Section eyebrow="Visibility heatmap" title="Active promotions visible to each platform"
        sub="% of active promotions surfaced in each agent platform. The gap between Sephora and Amazon is the visibility tax of unstructured deals.">
        <Card padding={0}>
          <div style={{ padding:'18px 26px 14px', display:'grid', gridTemplateColumns:'170px repeat(5, 1fr)', gap:14, alignItems:'center', borderBottom:'1px solid var(--border)' }}>
            <span></span>
            {D.visibilityHeatmap.platforms.map(p => <span key={p} style={{ fontSize:12, fontWeight:700, color:'var(--ink)', textAlign:'center', letterSpacing:'-0.005em' }}>{p}</span>)}
          </div>
          {D.visibilityHeatmap.rows.map((row, i) => (
            <div key={row.name} style={{ padding:'14px 26px', display:'grid', gridTemplateColumns:'170px repeat(5, 1fr)', gap:14, alignItems:'center', borderBottom: i < D.visibilityHeatmap.rows.length-1 ? '1px solid var(--border)' : 'none', background: row.self ? 'rgba(1,102,255,0.025)' : 'transparent' }}>
              <span style={{ display:'inline-flex', alignItems:'center', gap: 9, fontSize:13.5, fontWeight: row.self ? 700 : 600, color: row.self ? 'var(--accent-ink)' : 'var(--ink)' }}>
                <BrandMark letter={row.name[0]} color={row.self ? 'var(--accent)' : '#1A1A1F'}/>
                {row.name}
                {row.self && <span style={{ fontSize:9.5, color:'var(--accent)', letterSpacing:'0.1em', textTransform:'uppercase', fontWeight:700, padding:'2px 6px', borderRadius:4, background:'var(--accent-tint)' }}>YOU</span>}
              </span>
              {row.values.map((v, j) => {
                const intensity = v / 100;
                return (
                  <div key={j} style={{ height:50, borderRadius:9, background: row.self
                      ? `rgba(1,102,255,${0.12 + intensity*0.65})`
                      : `linear-gradient(135deg, rgba(70,69,85,${0.06 + intensity*0.42}), rgba(70,69,85,${0.04 + intensity*0.36}))`,
                      display:'flex', alignItems:'center', justifyContent:'center', fontSize:14.5, fontWeight:700, color: intensity > 0.65 ? '#fff' : 'var(--ink)', fontVariantNumeric:'tabular-nums', letterSpacing:'-0.01em', boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.04)' }}>
                    {v}%
                  </div>
                );
              })}
            </div>
          ))}
        </Card>
      </Section>

      {/* Pricing health */}
      <Section eyebrow="Pricing health" title="Operating health, agent-channel-aware">
        <Card padding={0}>
          <div style={{ padding:'12px 22px', display:'grid', gridTemplateColumns:'minmax(220px,1.4fr) 130px 130px 110px minmax(220px,1.6fr)', gap:14, fontSize:10, fontWeight:700, letterSpacing:'0.13em', textTransform:'uppercase', color:'var(--text-muted)', borderBottom:'1px solid var(--border)', background:'var(--canvas)' }}>
            <span>Metric</span><span>Value</span><span>Trend (30d)</span><span>Health</span><span>Outcome it drives</span>
          </div>
          {D.pricingHealth.map((m, i) => (
            <div key={i} style={{ padding:'18px 22px', display:'grid', gridTemplateColumns:'minmax(220px,1.4fr) 130px 130px 110px minmax(220px,1.6fr)', gap:14, alignItems:'center', borderBottom: i < D.pricingHealth.length-1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontSize:14, color:'var(--ink)', fontWeight:500, letterSpacing:'-0.005em' }}>{m.metric}</span>
              <span>
                <span style={{ fontSize:20, fontWeight:700, color:'var(--ink)', letterSpacing:'-0.025em', fontVariantNumeric:'tabular-nums' }}>{m.value}</span>
                <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:3 }}>{m.sub}</div>
              </span>
              <span style={{ display:'inline-flex', alignItems:'center', gap: 7 }}>
                <Icon name={m.trend === '↗' ? 'trending-up' : m.trend === '↘' ? 'trending-down' : 'minus'} size={14} color={m.trendLabel === 'declining' || m.trendLabel === 'worsening' || m.trendLabel === 'growing' ? 'var(--invisible)' : 'var(--text-muted)'}/>
                <span style={{ fontSize:12, color:'var(--text-muted)' }}>{m.trendLabel}</span>
              </span>
              <span><StatusChip status={m.health} size="sm"/></span>
              <span style={{ fontSize:13, color:'var(--text)' }}>{m.outcome}</span>
            </div>
          ))}
        </Card>
      </Section>
    </div>
  );
}

// SKU metadata for product tiles
const SKU_META = [
  { brand:'Drunk Elephant',     kind:'jar',    color:'drunk-elephant' },
  { brand:'Rare Beauty',        kind:'tube',   color:'rare-beauty' },
  { brand:'Tatcha',             kind:'jar',    color:'tatcha' },
  { brand:'The Ordinary',       kind:'bottle', color:'ordinary' },
  { brand:'Charlotte Tilbury',  kind:'spray',  color:'tilbury' },
  { brand:'Olaplex',            kind:'bottle', color:'olaplex' },
  { brand:'Dyson',              kind:'flask',  color:'dyson' },
  { brand:'YSL Beauty',         kind:'spray',  color:'ysl' },
];

window.ReadinessV2 = ReadinessV2;
window.DealPerformanceV2 = DealPerformanceV2;
window.CompetitiveIntelV2 = CompetitiveIntelV2;
