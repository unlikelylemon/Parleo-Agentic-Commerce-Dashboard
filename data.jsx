// All synthetic data for the Agent Commerce Command Center.
// Single source of truth referenced by every page.

const DATA = {
  merchant: {
    name: 'Sephora Beauty',
    category: 'Beauty & Skincare',
    handle: 'sephora_us',
    dateRange: 'Apr 1 – Apr 30, 2026',
    refreshed: 'May 1, 06:42 UTC',
  },

  composite: {
    observed: { score: 54, grade: 'C+', delta: '+6', label: 'Observed Score', sub: 'Based on publicly available data' },
    full:     { score: 72, grade: 'B',  delta: '+18', label: 'Full Score',     sub: 'All dimensions active' },
    industryAvg: 47,
    topQuartile: 72,
    history: [38, 41, 44, 46, 48, 54], // Nov..Apr
    historyMonths: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
  },

  ars: {
    observed: { score: 68, grade: 'B−', delta: '+4' },
    full:     { score: 74, grade: 'B',  delta: '+6' },
    industryAvg: 52,
    topQuartile: 78,
    infrastructure: {
      score: 61,
      metrics: [
        { metric: 'Structured data coverage', value: '34% of PDPs have schema.org markup', score: 34, status: 'invisible',
          note: 'Two-thirds of your catalog is invisible to agents that rely on structured data.' },
        { metric: 'Product feed freshness', value: 'Google Shopping feed last updated 72 hrs ago', score: 48, status: 'partial',
          note: 'Your products show stale data to comparison agents; competitors refresh every 6 hrs.' },
        { metric: 'Promotion API discoverability', value: 'No public endpoints discovered', score: 12, status: 'invisible',
          note: 'Agents cannot programmatically access any of your promotions.' },
        { metric: 'Agent crawlability', value: 'Client-side rendering blocks GPTBot, PerplexityBot, ClaudeBot', score: 61, status: 'partial',
          note: 'Three major AI shopping agents cannot fully render your product pages.' },
      ],
    },
    integrity: {
      score: 58,
      metrics: [
        { metric: 'Offer accuracy rate', value: '78% of stated discounts match checkout', score: 78, status: 'partial',
          note: '1 in 5 promotions shows a different price at checkout than what is advertised.' },
        { metric: 'Expired offer rate', value: '12 promos past stated end date still surfaced', score: 38, status: 'invisible',
          note: 'Agents that quote expired deals learn not to trust your pricing data.' },
        { metric: 'Eligibility clarity', value: 'Conditions in fine print, not structured', score: 29, status: 'invisible',
          note: 'Agents cannot parse who qualifies for your promotions.' },
        { metric: 'Stackability signals', value: 'Absent on all 23 active promotions', score: 15, status: 'invisible',
          note: 'No agent can determine whether your promotions combine.' },
      ],
    },
  },

  adpi: {
    observed: { score: 41, grade: 'D+', delta: '+3', label: 'Partial — 2 of 4 dimensions require integration' },
    full:     { score: 69, grade: 'B−', delta: '+28', label: 'Full — all dimensions active' },
    industryAvg: 38,
    topQuartile: 65,
    visibility: {
      score: 52,
      metrics: [
        { metric: 'Promo structured data', value: '47% of active promos have schema.org/Offer', score: 47, status: 'partial' },
        { metric: 'Offer feed freshness', value: 'Google Merchant Promotions feed 18 hrs stale', score: 62, status: 'partial' },
        { metric: 'Deal surface area', value: 'Present on 3 of 7 agent-accessible channels', score: 43, status: 'invisible' },
        { metric: 'Coupon discoverability', value: '2 of 5 active codes behind email-gated modal', score: 55, status: 'partial' },
      ],
      callout: 'Your 7-piece GWP offer (worth ~$12 in perceived value) exists only as an email banner and homepage hero image. It does not exist in agent commerce. Neither does your Rouge 20% seasonal event, your birthday gift, or your 3x points on skincare promotion.',
    },
    pricing: {
      score: 44,
      metrics: [
        { metric: 'Net price rank', value: '#3 of 4 retailers after visible promos', score: 38, status: 'invisible' },
        { metric: 'Price stability index', value: '2.4 changes/SKU in trailing 30 days', score: 42, status: 'partial' },
        { metric: 'MAP compliance', value: '2 SKUs flagged below MAP threshold', score: 71, status: 'partial' },
        { metric: 'Price-match discoverability', value: 'Policy in PDF, not machine-readable', score: 25, status: 'invisible' },
      ],
      rank: [
        { merchant: 'Amazon',    rank: 1, value: 100 },
        { merchant: 'Ulta',      rank: 2, value: 92  },
        { merchant: 'Sephora',   rank: 3, value: 78, self: true },
        { merchant: 'Nordstrom', rank: 4, value: 71  },
      ],
    },
    personalization: {
      score: 78,
      lockedNarrative: [
        'We detected your loyalty program: Beauty Insider with three tiers (Insider, VIP, Rouge). We can see it exists. We cannot see tier-specific pricing.',
        'Every Rouge member who shops through an AI agent is almost certainly receiving your standard, non-member pricing — in the fastest-growing, highest-converting shopping channel.',
        'For a program with 34M+ members, even a small percentage shopping via agents represents significant missed personalization revenue.',
      ],
      cta: 'Connect loyalty platform',
      metrics: [
        { metric: 'Loyalty tier API', value: 'Active, avg response 38ms', score: 85, status: 'visible' },
        { metric: 'Segment offer exposure', value: '3 of 4 segment types exposed to agents', score: 72, status: 'partial' },
        { metric: 'Dynamic incentive triggers', value: 'First-purchase and win-back configured', score: 68, status: 'partial' },
        { metric: 'Personalization latency', value: '38ms avg (threshold: 100ms)', score: 88, status: 'visible' },
      ],
    },
    attribution: {
      score: 71,
      lockedNarrative: [
        'Without agent-level attribution, every improvement you make to your agentic presence is unmeasurable.',
        'You cannot tell which agent platforms drive your best conversions, which promotions outperform in agent contexts, or whether the structured data fix you made last week actually shifted your ranking.',
        'This is the first integration we recommend. It creates the measurement baseline that justifies every subsequent investment.',
      ],
      cta: 'Connect analytics',
      metrics: [
        { metric: 'Agent conversion tracking', value: 'Active across 4 platforms', score: 78, status: 'visible' },
        { metric: 'Promo lift by channel', value: 'ChatGPT +22%, Gemini +14%, Perplexity +31%', score: 65, status: 'partial' },
        { metric: 'Offer A/B signal', value: '2 active experiments running', score: 58, status: 'partial' },
        { metric: 'Attribution accuracy', value: '82% of agent sessions matched to revenue', score: 82, status: 'visible' },
      ],
    },
  },

  leakage: {
    observed: { low: 180, high: 340, label: 'Estimated', methodology: 'Industry-average conversion × estimated AOV' },
    full:     { measured: 47, label: 'Measured', methodology: 'Actual conversion × actual AOV across agent traffic' },
    audited: 23,
    visible: 14,
    partial: 6,
    invisible: 3,
    history: [
      { q: 'Q4 2025', low: 290, high: 520 },
      { q: 'Q1 2026', low: 220, high: 410 },
      { q: 'Q2 2026', low: 180, high: 340 },
    ],
  },

  agentRevenue: { value: 1.2, unit: 'M', delta: '+18%', period: 'MoM' },

  dimensionsSnapshot: [
    { name: 'Agent Infrastructure',     observed: 61, full: 67, parent: 'ARS',  tag: 'CRAWLED',  status: 'partial' },
    { name: 'Offer Integrity',          observed: 58, full: 64, parent: 'ARS',  tag: 'CRAWLED',  status: 'partial' },
    { name: 'Deal Visibility',          observed: 52, full: 58, parent: 'ADPI', tag: 'CRAWLED',  status: 'invisible' },
    { name: 'Pricing Competitiveness',  observed: 44, full: 51, parent: 'ADPI', tag: 'CRAWLED',  status: 'invisible' },
    { name: 'Incentive Personalization', observed: null, full: 78, parent: 'ADPI', tag: 'MERCHANT', status: 'visible',
      lockedReason: 'Loyalty platform not connected' },
    { name: 'Deal Attribution',         observed: null, full: 71, parent: 'ADPI', tag: 'MERCHANT', status: 'visible',
      lockedReason: 'Analytics not connected' },
  ],

  recommendations: {
    observed: [
      { priority: 'Critical', fix: 'Connect loyalty platform', dimension: 'Incentive Personalization', score: '+15', revenue: 'Unlocks ~40% of total score', effort: 'Medium', timeline: 'medium' },
      { priority: 'Critical', fix: 'Connect analytics platform', dimension: 'Deal Attribution', score: '+12', revenue: 'Enables revenue measurement', effort: 'Medium', timeline: 'medium' },
      { priority: 'High', fix: 'Add structured markup to top 5 promotions', dimension: 'Deal Visibility', score: '+8', revenue: '+$45K/qtr', effort: 'Low', timeline: 'quick' },
      { priority: 'High', fix: 'Fix 12 expired promotions still surfaced', dimension: 'Offer Integrity', score: '+6', revenue: 'Stops trust erosion with agents', effort: 'Low', timeline: 'quick' },
      { priority: 'Medium', fix: 'Increase feed refresh 72hr → 6hr', dimension: 'Agent Infrastructure', score: '+5', revenue: '+12% crawl accuracy', effort: 'Low', timeline: 'quick' },
      { priority: 'Medium', fix: 'Add stackability signals to all promos', dimension: 'Offer Integrity', score: '+4', revenue: 'Agents can recommend stacking', effort: 'Low', timeline: 'quick' },
      { priority: 'Low', fix: 'Express price-match policy in structured format', dimension: 'Pricing Competitiveness', score: '+3', revenue: 'Agents can cite your guarantee', effort: 'Low', timeline: 'quick' },
    ],
    full: [
      { priority: 'High', fix: 'Make GWP promotion machine-readable (currently email-only)', dimension: 'Deal Visibility', score: '+4', revenue: '+$28K/qtr', effort: 'Low', timeline: 'quick' },
      { priority: 'High', fix: 'Expose Rouge tier pricing via loyalty API', dimension: 'Incentive Personalization', score: '+6', revenue: '+$95K/qtr in personalized conversions', effort: 'Medium', timeline: 'medium' },
      { priority: 'High', fix: 'Enable agent A/B testing on top 10 SKU promotions', dimension: 'Deal Attribution', score: '+3', revenue: '+8% conversion on agent traffic', effort: 'Medium', timeline: 'medium' },
      { priority: 'Medium', fix: 'Optimize Perplexity feed cadence (highest-converting channel)', dimension: 'Agent Infrastructure', score: '+2', revenue: '+$18K/qtr', effort: 'Low', timeline: 'quick' },
      { priority: 'Medium', fix: 'Add stackability metadata to BOGO promotions', dimension: 'Offer Integrity', score: '+3', revenue: '+$12K/qtr', effort: 'Low', timeline: 'quick' },
      { priority: 'Low', fix: 'Adjust margin floors on top 20 SKUs for agent comparisons', dimension: 'Pricing Competitiveness', score: '+2', revenue: '+$22K/qtr', effort: 'Medium', timeline: 'medium' },
    ],
  },

  promotions: [
    ['20% off Friends & Family',      'Seasonal', ['v','v','v','i','v'], 'partial',   'Missing Copilot feed'],
    ['Beauty Insider Birthday Gift',  'Loyalty',  ['i','i','i','i','i'], 'invisible', 'Behind auth wall'],
    ['GWP: 7-pc set w/ $50+',         'GWP',      ['i','i','i','i','i'], 'invisible', 'Email banner only'],
    ['15% off first purchase',        'Code',     ['v','v','i','i','v'], 'partial',   'Code behind modal'],
    ['Rouge 20% seasonal event',      'Loyalty',  ['i','i','i','i','i'], 'invisible', 'Tier-restricted, no API'],
    ['Free shipping $50+',            'Threshold',['v','v','v','v','v'], 'visible',   '—'],
    ['Drunk Elephant bundle',         'Bundle',   ['v','v','v','v','v'], 'visible',   '—'],
    ['Buy 2 Get 1 minis',             'BOGO',     ['v','i','v','i','v'], 'partial',   'Missing feed data'],
    ['3x points on skincare',         'Loyalty',  ['i','i','i','i','i'], 'invisible', 'Behind auth wall'],
    ['Amex Plat: $10 off $75',        'CLO',      ['i','i','i','i','i'], 'invisible', 'Card network only'],
    ['Summer Fridays Lip Butter BOGO','BOGO',     ['v','v','v','v','v'], 'visible',   '—'],
    ['$25 off $75 sitewide code',     'Code',     ['v','v','i','i','v'], 'partial',   'Not in Perplexity/Copilot'],
    ['Rare Beauty launch GWP',        'GWP',      ['i','i','i','i','i'], 'invisible', 'Landing page only'],
  ],

  skuPriceCompare: [
    ['Drunk Elephant Protini 50ml',     72.00, 72.00, 61.20, 68.49, null,  'Ulta',   'Visible 15% coupon in Shopping feed'],
    ['Rare Beauty Soft Pinch Blush',    25.00, 25.00, 25.00, 24.50, 25.00, 'Amazon', 'Subscribe & Save discount'],
    ['Tatcha Dewy Skin Cream 50ml',     72.00, 72.00, 72.00, 69.99, 72.00, 'Amazon', 'Third-party seller discount'],
    ['The Ordinary HA 2% + B5',          8.90,  8.90,  8.90,  8.90,  8.90, 'Tie',    'MAP enforced across all'],
    ['Charlotte Tilbury Setting Spray', 38.00, 38.00, 32.30, 36.10, 38.00, 'Ulta',   '21 Days of Beauty promo'],
    ['Olaplex No.3 Hair Perfector',     32.00, 32.00, 32.00, 28.97, 32.00, 'Amazon', 'Warehouse pricing'],
    ['Dyson Airwrap Multi-Styler',     599.99,599.99,599.99, null, 599.99, 'Tie',    'Authorized sellers only'],
    ['YSL Libre EDP 1.7oz',            140.00,140.00,140.00,129.99,140.00, 'Amazon', 'Grey market seller'],
  ],

  visibilityHeatmap: {
    platforms: ['ChatGPT','Gemini','Perplexity','Copilot','G. Shopping'],
    rows: [
      { name: 'Sephora',   self: true,  values: [61,58,47,34,72] },
      { name: 'Ulta',      values: [78,74,68,52,85] },
      { name: 'Amazon',    values: [92,89,85,81,95] },
      { name: 'Nordstrom', values: [55,51,42,38,68] },
    ],
  },

  pricingHealth: [
    { metric: 'Competitiveness Index',     value: '1.05', sub: '5% above market avg',          trend: '↗', trendLabel: 'worsening',   health: 'invisible', outcome: 'Win more agent transactions' },
    { metric: 'Win/Loss Rate',             value: '22%',  sub: 'agent comparisons won',         trend: '→', trendLabel: 'flat',        health: 'invisible', outcome: 'Higher conversion from agent traffic' },
    { metric: 'Margin at Risk',            value: '$420K',sub: 'per quarter',                   trend: '↗', trendLabel: 'growing',     health: 'partial',   outcome: 'Reducing this closes deal leakage' },
    { metric: 'Promo Frequency Gap',       value: '−3.2', sub: 'fewer visible promos/mo vs comp',trend: '→', trendLabel: 'flat',       health: 'partial',   outcome: 'Closing increases deal surface area' },
    { metric: 'Agent Recommendation Rate', value: '18%',  sub: 'recommended first in category',  trend: '↘', trendLabel: 'declining',   health: 'invisible', outcome: 'Most direct proxy for Share of Algorithm' },
  ],

  shareOfAlgorithm: {
    methodology: '75 shopping-intent queries × 10 runs × 4 platforms. Updated weekly.',
    cards: [
      { metric: 'Mention Rate',          value: '64%', sub: 'appears in 64% of responses',           competitor: 'Ulta: 71%',                 trend: '↘ −3% vs prior month', tone: 'invisible' },
      { metric: 'Share of Algorithm',    value: '22%', sub: 'of all merchant mentions',              competitor: 'Amazon: 31%, Ulta: 28%',    trend: '→ flat',               tone: 'partial' },
      { metric: 'Position Index',        value: '0.58', sub: '1.0 = always recommended first',       competitor: 'Amazon: 0.74',              trend: '↘ −0.04 vs prior month', tone: 'invisible' },
      { metric: 'Deal Citation Rate',    value: '34%', sub: 'mentions including a deal/price',       competitor: 'Ulta: 52%',                 trend: '↗ +2% vs prior month', tone: 'partial' },
    ],
    byPlatform: [
      { platform: 'ChatGPT',    sephora: 24, ulta: 26, amazon: 33, nordstrom: 17 },
      { platform: 'Gemini',     sephora: 21, ulta: 30, amazon: 28, nordstrom: 21 },
      { platform: 'Perplexity', sephora: 19, ulta: 27, amazon: 35, nordstrom: 19 },
      { platform: 'Copilot',    sephora: 23, ulta: 29, amazon: 29, nordstrom: 19 },
    ],
    strength: {
      sephora:   { primary: 18, positive: 42, neutral: 31, negative: 9 },
      ulta:      { primary: 24, positive: 39, neutral: 28, negative: 9 },
      amazon:    { primary: 35, positive: 34, neutral: 25, negative: 6 },
    },
    losses: [
      ['"best moisturizer under $40"',          'Amazon', '3rd',           'Amazon\'s price after coupon is lowest visible'],
      ['"compare foundation across retailers"', 'Ulta',   '2nd',           'Ulta\'s promo data is machine-readable'],
      ['"best skincare gift set"',              'Ulta',   'Not mentioned', 'Sephora\'s GWP invisible to agents'],
      ['"where to buy Drunk Elephant cheapest"','Amazon', '3rd',           'Amazon warehouse pricing visible'],
      ['"beauty loyalty programs worth joining"','Sephora','1st',          'Sephora wins on program reputation'],
    ],
    recRate: [21,22,20,19,19,18], // Nov..Apr
  },

  scenarios: {
    observed: [
      {
        title: 'Make your top 5 promotions machine-readable',
        effort: 'Low', effortDetail: 'Marketing team, 1–2 days per promotion',
        rows: [
          ['Deal Visibility score',       '52',                  '68',                  '+16 pts'],
          ['Agent Recommendation Rate',   '18%',                 '23%',                 '+5 pp'],
          ['Deal Leakage',                '$180–340K/qtr',       '$120–220K/qtr',       '−$60–120K/qtr'],
          ['Composite Score',             '54',                  '61',                  '+7 pts (C+ → B−)'],
        ],
      },
      {
        title: 'Fix product feed refresh cadence to 6-hour',
        effort: 'Low', effortDetail: 'Engineering, 1 day',
        rows: [
          ['Agent Infrastructure score',  '61',                  '72',                  '+11 pts'],
          ['Price accuracy in agent comparisons', '78%',         '94%',                 '+16 pp'],
          ['Composite Score',             '54',                  '58',                  '+4 pts'],
        ],
      },
      {
        title: 'Connect loyalty platform + attribution',
        effort: 'Medium', effortDetail: '2–3 week integration',
        flagship: true,
        rows: [
          ['ADPI score',                  '41 (partial)',        '69 (full)',           '+28 pts'],
          ['Deal Leakage',                '$180–340K/qtr (est.)','$47K/qtr (measured)', '−75% to −85%'],
          ['New metric unlocked',         '—',                   'Agent-Attributed Rev','$1.2M/qtr'],
          ['Composite Score',             '54',                  '72',                  '+18 pts (C+ → B)'],
        ],
      },
    ],
    full: [
      {
        title: 'Run promo A/B tests across top-converting agent channels',
        effort: 'Medium', effortDetail: 'Experiment design + tagging, 1–2 weeks',
        rows: [
          ['Deal Attribution score',      '71',                  '82',                  '+11 pts'],
          ['Conversion lift on tested promos','—',               '+8–14%',              'channel-dependent'],
          ['Composite Score',             '72',                  '76',                  '+4 pts (B → B+)'],
        ],
      },
      {
        title: 'Optimize feed cadence per platform (Perplexity-first)',
        effort: 'Low', effortDetail: 'Engineering, 2 days',
        rows: [
          ['Perplexity mention rate',     '19%',                 '27%',                 '+8 pp'],
          ['Agent-Attributed Revenue',    '$1.2M/qtr',           '$1.36M/qtr',          '+$160K/qtr'],
          ['Composite Score',             '72',                  '74',                  '+2 pts'],
        ],
      },
      {
        title: 'Adjust margin floors for top 20 SKUs in agent comparisons',
        effort: 'Medium', effortDetail: 'Pricing team review + governance',
        flagship: true,
        rows: [
          ['Pricing Competitiveness score','51',                 '64',                  '+13 pts'],
          ['Net price rank',              '#3 of 4',             '#2 of 4',             '↑ 1 position'],
          ['Margin at Risk',              '$420K/qtr',           '$310K/qtr',           '−$110K/qtr'],
          ['Composite Score',             '72',                  '77',                  '+5 pts (B → B+)'],
        ],
      },
    ],
    summary: {
      observed: 'If you implement all three fixes, your Agent Commerce Score moves from 54 (C+) to approximately 76 (B+). Deal Leakage drops from $180–340K/quarter to under $50K/quarter measured. You unlock Agent-Attributed Revenue at $1.2M/quarter. Total estimated quarterly impact: $1.3M–$1.7M.',
      full:     'Stacking all three optimization plays moves your score from 72 (B) to 84 (A−), pushes you to #2 in net-price rank within Beauty, and is projected to add $480K–$640K in measured Agent-Attributed Revenue per quarter on top of the $1.2M baseline.',
    },
  },

  agentTraffic: [
    ['ChatGPT',        '~42,000', '24%', '~10,080', '4.2%'],
    ['Gemini',         '~28,000', '21%', '~5,880',  '3.1%'],
    ['Perplexity',     '~15,000', '19%', '~2,850',  '5.8%'],
    ['Copilot',         '~8,000', '23%', '~1,840',  '2.4%'],
    ['Google AI Mode', '~18,000', '22%', '~3,960',  '3.7%'],
  ],
};

window.DATA = DATA;
