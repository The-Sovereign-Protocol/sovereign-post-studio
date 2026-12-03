export type TemplateCategory =
  | 'Crowdfund & Blinks'
  | 'Screener -> Predict Loop'
  | 'Attention Index Perps'
  | 'LMSR Dual-Engine'
  | '5 SOL VIP & Tiers'
  | 'Build-in-Public Logs'
  | 'Bahasa Melayu & MY'
  | 'Telegram & Alpha Drops'
  | 'Superteam & Grants'
  | 'Viral Hooks & Polls';

export type TemplateLang = 'EN' | 'BM';

export interface PostTemplate {
  id: string;
  category: TemplateCategory;
  lang: TemplateLang;
  title: string;
  tone: string;
  body: string;
  shareUrlTarget?: 'predict' | 'screener' | 'blink' | 'dial' | 'architect' | 'attention';
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Crowdfund & Blinks',
  'Screener -> Predict Loop',
  'Attention Index Perps',
  'LMSR Dual-Engine',
  '5 SOL VIP & Tiers',
  'Build-in-Public Logs',
  'Bahasa Melayu & MY',
  'Telegram & Alpha Drops',
  'Superteam & Grants',
  'Viral Hooks & Polls',
];

export const POST_TEMPLATES: PostTemplate[] = [
  // =========================================================================
  // 1. CROWDFUND & BLINKS (15)
  // =========================================================================
  {
    id: 'cf-01',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Genesis Blink Launch',
    tone: 'High-Urgency Launch',
    shareUrlTarget: 'blink',
    body: `Sovereign Predict Crowdfund is LIVE on Solana.

Back Dual-Engine LMSR Prediction & 0–100 Attention Index Markets in 1 click via Blink:
• 0.5 SOL · Early Scout (0% fees 3m)
• 5 SOL · Market Architect (VIP Sovereign Screener)
• 25+ SOL · Founding Backer (Lifetime 0% + SOL Rev Share)

{BLINK_URL}`,
  },
  {
    id: 'cf-02',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Short X Blink Drop',
    tone: 'Punchy <=280',
    shareUrlTarget: 'blink',
    body: `1-click Solana Blink to back Sovereign Predict:
0.5 SOL = 0% fees 3m
5 SOL = VIP Sovereign Screener + 0% fees 12m
25+ SOL = Lifetime 0% + SOL Rev Share

Unfurl & back directly: {BLINK_URL}`,
  },
  {
    id: 'cf-03',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Dial.to Preview Callout',
    tone: 'Interactive Demo',
    shareUrlTarget: 'dial',
    body: `Don't just read another Solana pitch deck — test the live Blink transaction card right now.

Preview Sovereign Predict on Dial.to or contribute from 0.5 SOL:
{DIAL_URL}`,
  },
  {
    id: 'cf-04',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: '3-Milestone Transparency',
    tone: 'Trust & Roadmap',
    shareUrlTarget: 'predict',
    body: `Where does every SOL in the Sovereign Predict crowdfund go?

1. 250 SOL · Tier 1 Genesis: Anchor audit + Devnet LMSR deployment
2. 500 SOL · Tier 2 Expansion: Initial market liquidity + Pyth/Social oracles
3. 1,000+ SOL · Tier 3 Scale: Mainnet Attention Perps + CEX/DEX feeds

Verify live treasury on-chain: {PREDICT_URL}`,
  },
  {
    id: 'cf-05',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Zero VC Insider Round',
    tone: 'Community-First',
    shareUrlTarget: 'predict',
    body: `No private VC discount. No locked insider cliffs dumping on retail.

Sovereign Predict is raising a transparent 250 / 500 / 1,000+ SOL community crowdfund directly on Solana. Every backer tier is verifiable on-chain by wallet address.

Check tiers: {PREDICT_URL}`,
  },
  {
    id: 'cf-06',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'On-Chain Leaderboard Flex',
    tone: 'Social Proof',
    shareUrlTarget: 'predict',
    body: `Every 0.5+ SOL contributor to Sovereign Predict gets indexed on our live On-Chain Backer Wall + unlocks a downloadable Backer Flex Card.

Want the #1 Genesis Scout spot? Verify your wallet tier here:
{PREDICT_URL}`,
  },
  {
    id: 'cf-07',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Scout Referral Memo Engine',
    tone: 'Growth Loop',
    shareUrlTarget: 'predict',
    body: `Sharing Sovereign Predict? Don't drop a naked link — attach your Solana wallet with ?ref=YOUR_WALLET.

Every contribution through your Scout link writes your wallet into the Solana Memo program on-chain.

Generate your Scout link: {PREDICT_URL}`,
  },
  {
    id: 'cf-08',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'QR + Wallet Adapter Ready',
    tone: 'Frictionless UX',
    shareUrlTarget: 'predict',
    body: `Phantom, Solflare, Backpack, Solana Pay QR, or an X Blink.

Whichever way you trade on Solana, backing Sovereign Predict takes under 8 seconds with real-time RPC balance updates.

Portal: {PREDICT_URL}`,
  },
  {
    id: 'cf-09',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Early Scout 0.5 SOL Entry',
    tone: 'Accessible Tier',
    shareUrlTarget: 'predict',
    body: `You don't need whale capital to be an early protocol backer on Solana.

0.5 SOL (Early Scout) gets you:
✓ 0% platform taker fees for 3 months
✓ 1.5x Early Points multiplier
✓ Verified Genesis Scout badge on-chain

Claim your slot: {PREDICT_URL}`,
  },
  {
    id: 'cf-10',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Fee Savings Math Hook',
    tone: 'ROI Focused',
    shareUrlTarget: 'predict',
    body: `Trade $25K/month on prediction markets at a 1.5% fee = $375/month burned in fees ($4,500/year).

Or back Sovereign Predict's Market Architect tier (5 SOL) once and lock 0% taker fees for 12 months + VIP Sovereign Screener access.

Run the calculator: {PREDICT_URL}`,
  },
  {
    id: 'cf-11',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Verified Treasury Accountability',
    tone: 'Credibility',
    shareUrlTarget: 'predict',
    body: `Before sending 1 lamport to any crowdfund, verify the address.

Sovereign Predict's official Solana treasury:
{TREASURY}

Live balance, recent transactions, and tier verification are open to anyone 24/7: {PREDICT_URL}`,
  },
  {
    id: 'cf-12',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Founding Backer Lifetime Deal',
    tone: 'Whale Conviction',
    shareUrlTarget: 'predict',
    body: `For heavy Solana traders & funds:

25+ SOL Sovereign Founding Backer unlocks:
• 0% taker fees FOR LIFE
• 4.0x Points Multiplier
• Protocol SOL Revenue Share eligibility
• VIP Sovereign Screener + priority market listings

Details: {PREDICT_URL}`,
  },
  {
    id: 'cf-13',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'Weekend Solana Builder Push',
    tone: 'Casual Builder',
    shareUrlTarget: 'blink',
    body: `Most projects ask for money before shipping a single route.

We already shipped the live LMSR + Attention Perps MVP, Sovereign Screener, dynamic OG cards, and Solana Blinks.

Now raising our 250 SOL Tier 1 Audit milestone: {BLINK_URL}`,
  },
  {
    id: 'cf-14',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'One Link Everything Works',
    tone: 'Direct CTA',
    shareUrlTarget: 'predict',
    body: `Test the LMSR simulator -> Check the 0–100 Attention Perps -> Calculate your fee savings -> Back via Blink or Wallet.

Everything is live in one terminal: {PREDICT_URL}`,
  },
  {
    id: 'cf-15',
    category: 'Crowdfund & Blinks',
    lang: 'EN',
    title: 'First Cohort Closing Call',
    tone: 'Momentum',
    shareUrlTarget: 'architect',
    body: `Genesis Cohort pricing won't stay open once Tier 1 (250 SOL) closes and Mainnet audits lock in.

Lock your Early Scout (0.5 SOL) or Market Architect (5 SOL) fee shield today:
{ARCHITECT_URL}`,
  },

  // =========================================================================
  // 2. SCREENER -> PREDICT LOOP (15)
  // =========================================================================
  {
    id: 'loop-01',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Detect -> Trade Thesis',
    tone: 'Ecosystem Core',
    shareUrlTarget: 'screener',
    body: `We aren't building a single isolated dApp. We're building a closed-loop Solana intelligence & trading ecosystem:

1. Sovereign Screener -> Detects early Pump.fun momentum & smart-money co-buys
2. "Bet on Attention" -> Sends the live signal directly into Sovereign Predict 0–100 Attention Perps

Try the loop: {SCREENER_URL}`,
  },
  {
    id: 'loop-02',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Bet on Attention Button Live',
    tone: 'Product Announcement',
    shareUrlTarget: 'screener',
    body: `NEW: Click "Bet on Attention" next to any trending token or smart-money cluster in Sovereign Screener.

It opens Sovereign Predict with that exact ticker, narrative, and 0–100 score pre-loaded for perpetual attention trading.

Screener = Find alpha. Predict = Trade alpha.
{SCREENER_URL}`,
  },
  {
    id: 'loop-03',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Why 2 Products Beat 1',
    tone: 'Investor Thesis',
    shareUrlTarget: 'predict',
    body: `Why do most prediction markets starve for daily active traders? No native discovery funnel.

Sovereign Screener already scans PumpPortal launches, rug gates & cabal clusters. Every hot ticker now feeds straight into Sovereign Predict via 1-click "Bet on Attention".

{PREDICT_URL}`,
  },
  {
    id: 'loop-04',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Anti-Rug Screener + Perps',
    tone: 'Trader Angle',
    shareUrlTarget: 'screener',
    body: `Hate buying illiquid micro-caps only to get bundled or dev-dumped?

Spot the narrative velocity on Sovereign Screener first, check the Dev/Bundle/Top-10 gates, then click "Bet on Attention" to trade its momentum index on Sovereign Predict.

{SCREENER_URL}`,
  },
  {
    id: 'loop-05',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Cross-App VIP Flywheel',
    tone: 'Flywheel Breakdown',
    shareUrlTarget: 'architect',
    body: `The Sovereign Protocol Flywheel:
• Traders use Sovereign Screener daily for Solana launches & funding arb
• Top banner & "Bet on Attention" route high-intent flow into Sovereign Predict
• 5+ SOL Predict backers unlock VIP Screener access + 0% fees for 12 months

Join the flywheel: {ARCHITECT_URL}`,
  },
  {
    id: 'loop-06',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Live Deep-Link Demo',
    tone: 'Interactive Preview',
    shareUrlTarget: 'attention',
    body: `See how Sovereign Screener talks directly to Sovereign Predict:

Click this deep-link to watch a live Screener signal auto-populate into Sovereign Predict's 0–100 Attention Perps terminal:
{ATTENTION_URL}`,
  },
  {
    id: 'loop-07',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Smart-Money Co-Buy to Perp',
    tone: 'Whale Tracking',
    shareUrlTarget: 'screener',
    body: `When 4 alpha wallets co-buy a Solana narrative within 60 seconds, you have seconds to react.

Sovereign Screener flags the Organic Co-Buy cluster -> 1 click on "Bet on Attention" opens a Long/Short 0–100 Attention market on Sovereign Predict.

{SCREENER_URL}`,
  },
  {
    id: 'loop-08',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Two Live Vercel Apps Today',
    tone: 'Proof of Execution',
    shareUrlTarget: 'screener',
    body: `Talk is cheap on Crypto Twitter. Here are two working Solana products live right now:

• Discovery Suite: {SCREENER_URL}
• Dual-Engine Prediction Terminal: {PREDICT_URL}

Connected together via "Bet on Attention" deep-links.`,
  },
  {
    id: 'loop-09',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: '5-Module Screener Power',
    tone: 'Feature Highlight',
    shareUrlTarget: 'screener',
    body: `Inside Sovereign Screener:
1. Pump.fun 0–100 Opportunity Screener
2. Smart-Money & Cabal Cluster Radar
3. Polymarket Arbitrage Scanner
4. Perp Funding Rate Arb Terminal
5. On-Chain Journal & Token Gate

Plus direct "Bet on Attention" routing to Sovereign Predict: {SCREENER_URL}`,
  },
  {
    id: 'loop-10',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Short Screener -> Predict',
    tone: 'Punchy <=280',
    shareUrlTarget: 'screener',
    body: `Detect the narrative on Sovereign Screener -> Click "Bet on Attention" -> Trade the 0–100 Attention Index on Sovereign Predict.

Real Solana ecosystem synergy, live today: {SCREENER_URL}`,
  },
  {
    id: 'loop-11',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Shorting Overhyped Cabals',
    tone: 'Contrarian Alpha',
    shareUrlTarget: 'screener',
    body: `Spot a 40% same-funder Sybil/Cabal bundle in Sovereign Screener?

Don't buy the bag. Hit "Bet on Attention" and fade the hype with a SHORT position on Sovereign Predict's Attention Index.

{SCREENER_URL}`,
  },
  {
    id: 'loop-12',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Attention Has a Price Feed',
    tone: 'Narrative',
    shareUrlTarget: 'predict',
    body: `Attention is the most valuable asset in crypto, yet traders only have spot memecoins or binary polls to express a view.

Sovereign Screener quantifies attention (0–100). Sovereign Predict lets you Long or Short it with leverage.

{PREDICT_URL}`,
  },
  {
    id: 'loop-13',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'From Discovery to Execution',
    tone: 'Builder Conviction',
    shareUrlTarget: 'predict',
    body: `A serious Solana terminal shouldn't stop at a watchlist table.

By wiring Sovereign Screener directly into Sovereign Predict, every high-score token becomes a live, shareable Attention Market in one click.

Explore: {PREDICT_URL}`,
  },
  {
    id: 'loop-14',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Polymarket Arb + Sovereign Predict',
    tone: 'Cross-Market',
    shareUrlTarget: 'screener',
    body: `Compare live Polymarket odds inside Sovereign Screener, spot mispriced attention narratives on Solana, and route straight into Sovereign Predict.

Built for high-conviction edge: {SCREENER_URL}`,
  },
  {
    id: 'loop-15',
    category: 'Screener -> Predict Loop',
    lang: 'EN',
    title: 'Investor Proof Point',
    tone: 'Pitch Line',
    shareUrlTarget: 'predict',
    body: `Most teams pitch an idea and ask for 500 SOL.
We built the Screener, built the Prediction MVP, connected them with "Bet on Attention", and added Solana Blinks before asking for a single SOL.

Judge the execution: {PREDICT_URL}`,
  },

  // =========================================================================
  // 3. ATTENTION INDEX PERPS (15)
  // =========================================================================
  {
    id: 'att-01',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'What is an Attention Perp?',
    tone: 'Educational',
    shareUrlTarget: 'predict',
    body: `What if you could Long or Short pure internet mindshare from 0 to 100?

Sovereign Predict's Attention Perps track social velocity, on-chain buyer flow, and search momentum on a clean 0–100 index — with up to 5x leverage and 8h funding rates.

Test the live terminal: {PREDICT_URL}`,
  },
  {
    id: 'att-02',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Trade Narratives Not Dust',
    tone: 'Punchy <=280',
    shareUrlTarget: 'predict',
    body: `Stop guessing which of 40 derivative dog coins wins the narrative.

Long the entire narrative's 0–100 Attention Index directly on Sovereign Predict.

Try the interactive demo: {PREDICT_URL}`,
  },
  {
    id: 'att-03',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Shorting Peak Hype',
    tone: 'Contrarian',
    shareUrlTarget: 'predict',
    body: `Everyone knows when a crypto meta has hit 95/100 peak cringe on X — but you can't short a meme without risking infinite liquidation on thin spot perps.

On Sovereign Predict, the Attention Index is bounded 0–100. Short peak hype cleanly: {PREDICT_URL}`,
  },
  {
    id: 'att-04',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Bounded 0-100 Risk Advantage',
    tone: 'Quant / DeFi',
    shareUrlTarget: 'predict',
    body: `Why a 0–100 bounded Attention Index beats unbounded micro-cap perps:
• No 1000x wick manipulation wiping your margin in 1 block
• Funding rate balances Long vs Short sentiment every 8h
• Clean entry/exit pricing anchored to multi-source mindshare

Simulate a trade: {PREDICT_URL}`,
  },
  {
    id: 'att-05',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'AI Agents Attention Market',
    tone: 'Trend Callout',
    shareUrlTarget: 'predict',
    body: `AI Agents on Solana: cooling off or gearing up for another 85+ mindshare wave?

Test a 3x LONG or SHORT position on the $ATT-AI index inside Sovereign Predict's free $2,500 demo simulator:
{PREDICT_URL}`,
  },
  {
    id: 'att-06',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Nudge & Stress-Test Simulator',
    tone: 'Product Feature',
    shareUrlTarget: 'predict',
    body: `Inside Sovereign Predict's MVP Terminal you can literally simulate +5 / -5 mindshare shocks on any 0–100 Attention Market and watch your leveraged PnL update in real time.

Zero wallet risk to test: {PREDICT_URL}`,
  },
  {
    id: 'att-07',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Attention = Leading Indicator',
    tone: 'Market Thesis',
    shareUrlTarget: 'predict',
    body: `Price follows liquidity. Liquidity follows attention.

By turning 0–100 Attention Velocity into a tradeable perpetual market on Solana, Sovereign Predict lets traders capture the move BEFORE spot rotation finishes.

{PREDICT_URL}`,
  },
  {
    id: 'att-08',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Launch Any Topic in 10s',
    tone: 'Permissionless',
    shareUrlTarget: 'predict',
    body: `Have a narrative you think is going viral this week?

Hit "Create Market" inside Sovereign Predict to spin up a custom 0–100 Attention Index market or Binary LMSR poll with a shareable link in 10 seconds:
{PREDICT_URL}`,
  },
  {
    id: 'att-09',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Short Attention Hook',
    tone: 'Punchy <=280',
    shareUrlTarget: 'predict',
    body: `Binary markets ask: "Will it happen?"
Attention Perps ask: "How loud is it right now (0–100)?"

Trade both in one Solana terminal: {PREDICT_URL}`,
  },
  {
    id: 'att-10',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Memecoin Meta vs Index',
    tone: 'Comparison',
    shareUrlTarget: 'predict',
    body: `Spot memecoins: 99% die to dev dumps, bundle snipers, and dead LPs.
0–100 Attention Perps: track pure cultural velocity with transparent funding rates and zero rug-pull contract risk.

Try Sovereign Predict: {PREDICT_URL}`,
  },
  {
    id: 'att-11',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Funding Rate Mechanics',
    tone: 'DeFi Nerds',
    shareUrlTarget: 'predict',
    body: `When a narrative crowds at 88/100 on Sovereign Predict and everyone piles LONG, the 8h funding rate pays contrarian SHORTS to keep the index honest.

Pure market-driven sentiment discovery on Solana: {PREDICT_URL}`,
  },
  {
    id: 'att-12',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Shareable Demo PnL League',
    tone: 'Gamified Growth',
    shareUrlTarget: 'predict',
    body: `Start with $2,500 simulated USDC in the Sovereign Predict MVP Terminal.

Open Binary LMSR bets + 0–100 Attention Perps, beat the demo balance, and flex your live PnL straight to X in 1 click:
{PREDICT_URL}`,
  },
  {
    id: 'att-13',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Social Velocity Oracle Vision',
    tone: 'Tech Roadmap',
    shareUrlTarget: 'predict',
    body: `Our 0–100 Attention Oracle blends on-chain unique buyer velocity (via Sovereign Screener), X/social mention delta, and search trend momentum into a tamper-resistant index.

Read the architecture & back Tier 1: {PREDICT_URL}`,
  },
  {
    id: 'att-14',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: '1x to 5x Conviction Sizing',
    tone: 'Trader UX',
    shareUrlTarget: 'predict',
    body: `Low conviction? Run 1x on a 0–100 Attention market.
High conviction on a breaking Solana meta? Dial up to 5x collateral leverage in one slider.

Test the order ticket live: {PREDICT_URL}`,
  },
  {
    id: 'att-15',
    category: 'Attention Index Perps',
    lang: 'EN',
    title: 'Hedge Your Bags With Shorts',
    tone: 'Portfolio Hedge',
    shareUrlTarget: 'predict',
    body: `Holding spot Solana ecosystem tokens into a crowded conference week?

Hedge your mindshare exposure by shorting the sector's 0–100 Attention Index on Sovereign Predict:
{PREDICT_URL}`,
  },

  // =========================================================================
  // 4. LMSR DUAL-ENGINE (15)
  // =========================================================================
  {
    id: 'lmsr-01',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Why LMSR Beats Thin Books',
    tone: 'Technical Edge',
    shareUrlTarget: 'predict',
    body: `Why do new prediction markets feel dead on launch? Empty CLOB orderbooks with 30% bid-ask spreads.

Sovereign Predict uses Hanson's Logarithmic Market Scoring Rule (LMSR) — guaranteed continuous liquidity for YES/NO shares from Trade #1.

Test the math live: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-02',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Dual-Engine Architecture',
    tone: 'Product Explainer',
    shareUrlTarget: 'predict',
    body: `One terminal, two market engines on Solana:

1. Binary Markets (LMSR AMM) — Exact analytical YES/NO pricing with bounded LP loss ` + '`b * ln(2)`' + `
2. Attention Perps (0–100) — Leveraged continuous mindshare futures

No compromises: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-03',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Log-Sum-Exp Numerical Safety',
    tone: 'Engineering Flex',
    shareUrlTarget: 'predict',
    body: `Amateur AMMs break on floating-point overflow when ` + '`exp(q/b)`' + ` spikes.

Sovereign Predict implements log-sum-exp stabilized LMSR and closed-form budget share solving so every dollar quote is exact to the cent.

Play with the live simulator: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-04',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Instant Slippage Preview',
    tone: 'Trader UX',
    shareUrlTarget: 'predict',
    body: `Before you confirm a YES/NO trade on Sovereign Predict, the LMSR engine calculates exact shares received, average fill price, and post-trade probability shift in real time.

No surprise fills: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-05',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Configurable Liquidity Parameter b',
    tone: 'Market Creators',
    shareUrlTarget: 'predict',
    body: `Creating a niche community bet vs a macro Solana market?

Adjust the LMSR liquidity depth parameter ` + '`b`' + ` directly in Sovereign Predict's Create Market modal to control price sensitivity and max subsidy risk.

Try it: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-06',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Firedancer & Solana Macro Polls',
    tone: 'Ecosystem Polls',
    shareUrlTarget: 'predict',
    body: `Will Solana DeFi TVL exceed $18B before the Firedancer Mainnet milestone?

Trade the live LMSR probability curve or share the market link to challenge friends on X:
{PREDICT_URL}`,
  },
  {
    id: 'lmsr-07',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Sub-Second Solana Settlement',
    tone: 'Solana Speed',
    shareUrlTarget: 'predict',
    body: `Why build a Dual-Engine Prediction Terminal on Solana?

400ms block times + <$0.001 transaction fees + native X Blinks mean rebalancing LMSR odds or opening Attention Perps feels as fast as a Web2 app.

{PREDICT_URL}`,
  },
  {
    id: 'lmsr-08',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Short LMSR Hook',
    tone: 'Punchy <=280',
    shareUrlTarget: 'predict',
    body: `Empty orderbooks kill long-tail prediction markets.

LMSR guarantees 24/7 instant YES/NO liquidity on day one — paired with 0–100 Attention Perps in Sovereign Predict: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-09',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Challenge Friends on Any Market',
    tone: 'Viral Loop',
    shareUrlTarget: 'predict',
    body: `Disagree with the market odds on Sovereign Predict?

Every Binary & Attention market has a 1-click "Copy Link" and "Challenge on X" button that deep-links straight into that exact market ID.

Pick your side: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-10',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Bounded Worst-Case LP Loss',
    tone: 'LP Protection',
    shareUrlTarget: 'predict',
    body: `Every market maker asks: "What's my max downside if the market resolves 100% against my pool?"

With LMSR, max subsidy is mathematically capped at ` + '`b * ln(2)`' + `. Zero unbounded IL surprises.

Docs & Terminal: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-11',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: '4 Live Market Verticals',
    tone: 'Breadth',
    shareUrlTarget: 'predict',
    body: `Trade what you actually follow across 4 categories inside Sovereign Predict:
• Crypto & DeFi
• AI Agents
• Social Trends
• Tech & Launches

Live interactive MVP: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-12',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Permissionless Market Creation',
    tone: 'Creator Economy',
    shareUrlTarget: 'predict',
    body: `Spin up custom Binary YES/NO markets with explicit resolution rules or launch custom 0–100 Attention tickers in seconds — persisted locally and ready for on-chain Anchor pools.

Create your first market: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-13',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Exit Positions Anytime',
    tone: 'Liquidity Promise',
    shareUrlTarget: 'predict',
    body: `Don't wait weeks for event resolution to take profit.

In Sovereign Predict's LMSR engine, sell your YES or NO shares back into the continuous curve anytime the probability moves in your favor.

Test it: {PREDICT_URL}`,
  },
  {
    id: 'lmsr-14',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'No Fragmented Markets',
    tone: 'Simplicity',
    shareUrlTarget: 'predict',
    body: `Why jump across 4 sites for event odds, narrative velocity, and token momentum?

Sovereign Screener finds the catalyst. Sovereign Predict's Dual-Engine terminal prices both the event and the attention.

{PREDICT_URL}`,
  },
  {
    id: 'lmsr-15',
    category: 'LMSR Dual-Engine',
    lang: 'EN',
    title: 'Anchor Program Roadmap',
    tone: 'Dev Credibility',
    shareUrlTarget: 'predict',
    body: `Interactive math MVP -> Live today.
Crowdfund Tier 1 (250 SOL) -> Funds full Anchor smart contract security audit + Devnet LMSR & Attention Vaults.

Help ship audited Solana prediction infra: {PREDICT_URL}`,
  },

  // =========================================================================
  // 5. 5 SOL VIP & TIERS (15)
  // =========================================================================
  {
    id: 'vip-01',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: '5 SOL Market Architect Breakdown',
    tone: 'Flagship Offer',
    shareUrlTarget: 'architect',
    body: `The sweet spot in the Sovereign Predict Crowdfund is 5 SOL (Market Architect):

✓ 0% Taker Fees for 12 Full Months
✓ 2.5x Genesis Points Multiplier
✓ VIP Access to Sovereign Screener ({SCREENER_URL})
✓ Priority Custom Market Listings

Select 5 SOL directly: {ARCHITECT_URL}`,
  },
  {
    id: 'vip-02',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Why Backers Choose 5 SOL',
    tone: 'Value Stack',
    shareUrlTarget: 'architect',
    body: `Most crowdfunds give you a useless JPEG and a "thank you."

At 5 SOL on Sovereign Predict, you unlock a real trading edge: 12 months of 0% taker fees + VIP Sovereign Screener access + 2.5x points.

Lock it in: {ARCHITECT_URL}`,
  },
  {
    id: 'vip-03',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: '3-Tier Summary Table',
    tone: 'Clear Comparison',
    shareUrlTarget: 'predict',
    body: `Sovereign Predict Hybrid Backer Tiers:

1. Early Scout (0.5 – 4.9 SOL): 0% fees 3m · 1.5x pts
2. Market Architect (5 – 24.9 SOL): 0% fees 12m · 2.5x pts · VIP Sovereign Screener
3. Founding Backer (25+ SOL): 0% lifetime · 4x pts · SOL Rev Share

Pick your tier: {PREDICT_URL}`,
  },
  {
    id: 'vip-04',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'VIP Screener + Zero Fees Combo',
    tone: 'Cross-Product Perk',
    shareUrlTarget: 'architect',
    body: `Think of 5 SOL as an annual power-user pass across BOTH Sovereign Screener AND Sovereign Predict:

Zero taker fees for a year + VIP opportunity screener + 2.5x points boost.

Claim Market Architect: {ARCHITECT_URL}`,
  },
  {
    id: 'vip-05',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Short 5 SOL VIP Pitch',
    tone: 'Punchy <=280',
    shareUrlTarget: 'architect',
    body: `5 SOL Market Architect Tier on Sovereign Predict:
• 12 Months 0% Taker Fees
• 2.5x Points Multiplier
• VIP Sovereign Screener Access

Pre-select 5 SOL here: {ARCHITECT_URL}`,
  },
  {
    id: 'vip-06',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Breakeven Math at $50K Volume',
    tone: 'Quant Pitch',
    shareUrlTarget: 'architect',
    body: `If you trade $50K/month across prediction & attention markets, 1.5% fees cost you $9,000/year.

Market Architect (5 SOL) wipes that fee to 0% for 12 months AND gives you VIP Sovereign Screener access.

Check the Fee Calculator: {ARCHITECT_URL}`,
  },
  {
    id: 'vip-07',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Founding Backer Rev Share',
    tone: 'Equity-Like Yield',
    shareUrlTarget: 'predict',
    body: `Want aligned upside with protocol trading volume?

Sovereign Founding Backers (25+ SOL) lock lifetime 0% taker fees, 4.0x points multiplier, and protocol SOL revenue-share pool eligibility.

Inspect terms: {PREDICT_URL}`,
  },
  {
    id: 'vip-08',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Cumulative Wallet Upgrade',
    tone: 'Flexibility',
    shareUrlTarget: 'predict',
    body: `Started with 0.5 SOL Early Scout and want to upgrade later?

Our on-chain tier verifier sums ALL confirmed contributions from your Solana wallet — cross 5 SOL or 25 SOL anytime to auto-upgrade your tier!

Verify wallet: {PREDICT_URL}`,
  },
  {
    id: 'vip-09',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: '0.5 SOL Starter Tier',
    tone: 'Low Barrier',
    shareUrlTarget: 'predict',
    body: `Half a SOL. 90 days of 0% fees + 1.5x Points + permanent Genesis Scout record on-chain.

Best risk-reward entry in the Sovereign Predict crowdfund: {PREDICT_URL}`,
  },
  {
    id: 'vip-10',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Downloadable Backer Flex Card',
    tone: 'Community Pride',
    shareUrlTarget: 'predict',
    body: `Every tier on Sovereign Predict comes with a custom 1200x675 PNG Flex Card ready to drop in Alpha Discords & X timelines.

Select your tier & download yours: {PREDICT_URL}`,
  },
  {
    id: 'vip-11',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Utility Today Not Someday',
    tone: 'No Vaporware',
    shareUrlTarget: 'screener',
    body: `Why wait 12 months for TGE to get value from backing a project?

Sovereign Screener is live TODAY at {SCREENER_URL}. Market Architect backers get immediate VIP alignment across the suite.`,
  },
  {
    id: 'vip-12',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Priority Market Listing Rights',
    tone: 'KOL / Community Leaders',
    shareUrlTarget: 'architect',
    body: `Run a Solana community, DAO, or alpha group?

Market Architect (5+ SOL) gives you priority custom market listing access on Sovereign Predict — spin up official polls & attention markets for your community.

{ARCHITECT_URL}`,
  },
  {
    id: 'vip-13',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Scout Your Whale Friends',
    tone: 'Referral Incentive',
    shareUrlTarget: 'predict',
    body: `Know traders who do heavy volume on Polymarket or Pump.fun?

Send them your ?ref= Scout link. When they back 5 SOL or 25 SOL, your wallet gets permanent Solana Memo credit on our Top Scouts leaderboard.

{PREDICT_URL}`,
  },
  {
    id: 'vip-14',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: '4x Multiplier Advantage',
    tone: 'Points Meta',
    shareUrlTarget: 'predict',
    body: `Points multipliers in Sovereign Predict:
• Non-backer: 1.0x
• Early Scout (0.5 SOL): 1.5x
• Market Architect (5 SOL): 2.5x
• Founding Backer (25+ SOL): 4.0x

Size your multiplier early: {PREDICT_URL}`,
  },
  {
    id: 'vip-15',
    category: '5 SOL VIP & Tiers',
    lang: 'EN',
    title: 'Verify Any Backer in 1 Click',
    tone: 'Transparency',
    shareUrlTarget: 'predict',
    body: `Zero spreadsheets. Zero Discord ticket begging.

Paste any Solana address into our Wallet Tier Verifier and read its exact on-chain SOL total, fee discount, and multiplier straight from Solana RPC:
{PREDICT_URL}`,
  },

  // =========================================================================
  // 6. BUILD-IN-PUBLIC LOGS (15)
  // =========================================================================
  {
    id: 'dev-01',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Shipped 8 Growth Upgrades',
    tone: 'Dev Log',
    shareUrlTarget: 'predict',
    body: `Build Log — Sovereign Predict:
• Solana Actions Blink (/api/actions/crowdfund + /actions.json)
• On-chain 60-tx Backer & Scout Leaderboard
• Edge Dynamic OG Card (/api/og) + PNG Flex Card
• Fee Savings Calculator + Deep-Link Markets

Inspect live: {PREDICT_URL}`,
  },
  {
    id: 'dev-02',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Obsidian-Neon Rebrand Complete',
    tone: 'Design Log',
    shareUrlTarget: 'screener',
    body: `Just unified the visual language across the entire Sovereign Protocol stack:

Sovereign Screener ({SCREENER_URL}) now shares the exact obsidian-neon cyan/magenta design system with Sovereign Predict ({PREDICT_URL}).`,
  },
  {
    id: 'dev-03',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Solana Memo Attribution Shipped',
    tone: 'Technical Log',
    shareUrlTarget: 'predict',
    body: `Instead of storing referrals in a fragile Web2 database that anyone can spoof, Sovereign Predict writes Scout attributions (` + '`sp-crowdfund;ref:<WALLET>`' + `) straight into Solana's Memo Program on-chain.

Verifiable forever: {PREDICT_URL}`,
  },
  {
    id: 'dev-04',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Cross-App Screener Banner',
    tone: 'Shipping Update',
    shareUrlTarget: 'screener',
    body: `Shipped live cross-pollination between our two apps:

Sovereign Screener now pulls live treasury progress from Sovereign Predict's RPC API and lets traders jump straight to "Bet on Attention" on any trending token.

{SCREENER_URL}`,
  },
  {
    id: 'dev-05',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'CORS + Dial.to Blink Hardening',
    tone: 'Infra Update',
    shareUrlTarget: 'dial',
    body: `Dev detail that matters: configured strict Solana Actions v2.2.1 CORS headers on both /actions.json and /api/actions/crowdfund so Dial.to, Phantom & X extensions unfurl cleanly.

Preview the Blink: {DIAL_URL}`,
  },
  {
    id: 'dev-06',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Canvas PNG Flex Card Export',
    tone: 'Frontend Craft',
    shareUrlTarget: 'predict',
    body: `Zero backend image costs: built an instant 1200x675 HTML5 Canvas Flex Card generator inside Sovereign Predict so backers can export their tier card in 1 click and post to X.

Try it: {PREDICT_URL}`,
  },
  {
    id: 'dev-07',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: '100% Open TypeScript Stack',
    tone: 'Stack Showcase',
    shareUrlTarget: 'predict',
    body: `Under the hood of Sovereign Predict:
• Next.js 15 App Router + Edge OG ImageResponse
• @solana/web3.js + Wallet Adapter (Phantom, Solflare, Wallet Standard)
• Analytical LMSR AMM + 0–100 Attention Engine
• Paired with Vite + React Sovereign Screener

{PREDICT_URL}`,
  },
  {
    id: 'dev-08',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'RPC Failover Engineering',
    tone: 'Reliability',
    shareUrlTarget: 'predict',
    body: `Public Solana RPCs rate-limit constantly.

So we built multi-endpoint RPC failover + 20s server caching + batched ` + '`getParsedTransactions`' + ` into /api/crowdfund so treasury balances and backer leaderboards stay snappy under load.

{PREDICT_URL}`,
  },
  {
    id: 'dev-09',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Deep-Linkable Markets Shipped',
    tone: 'Growth Feature',
    shareUrlTarget: 'predict',
    body: `Every market in Sovereign Predict now supports ?market=<id> and ?attention=<ticker> URL deep-links.

No more telling someone "scroll down to tab 2 and search for X." Send one link and it opens the exact ticket: {PREDICT_URL}`,
  },
  {
    id: 'dev-10',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Short Builder Grind Post',
    tone: 'Punchy <=280',
    shareUrlTarget: 'predict',
    body: `Shipped this week:
• Sovereign Screener rebrand + live PumpPortal feed
• "Bet on Attention" Screener -> Predict deep-links
• Solana Blinks + On-chain Backer Wall

Keep shipping: {PREDICT_URL}`,
  },
  {
    id: 'dev-11',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Hit Vercel 100-Deploy Limit Laugh',
    tone: 'Relatable Founder',
    shareUrlTarget: 'predict',
    body: `You know you're shipping hard when you literally burn through 100 Vercel deployments in 24 hours polishing Blinks, Edge OG images, and cross-app deep-links.

Everything queued & ready on GitHub: {PREDICT_URL}`,
  },
  {
    id: 'dev-12',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Whitepaper + Pitch Deck Embedded',
    tone: 'Docs Update',
    shareUrlTarget: 'predict',
    body: `Don't just read bullet points — inspect the full Sovereign Predict Whitepaper v2 and Pitch Deck v2 directly inside the Docs & Roadmap section of the app.

{PREDICT_URL}`,
  },
  {
    id: 'dev-13',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Zero-Cost Bootstrap Proof',
    tone: 'Indie Hacker',
    shareUrlTarget: 'predict',
    body: `Built an entire dual-app Solana ecosystem (Screener + Dual-Engine Prediction Terminal + Blinks + 150-Template Launch Studio) with zero VC money.

Now opening the community crowdfund at 0.5 / 5 / 25 SOL: {PREDICT_URL}`,
  },
  {
    id: 'dev-14',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Pre-Seed vs Post-Product',
    tone: 'Founder Standard',
    shareUrlTarget: 'predict',
    body: `My rule for Web3 builders: never ask the community for SOL until they can click around a working product in their browser.

Click around first, judge the craft, then decide if you want to back it: {PREDICT_URL}`,
  },
  {
    id: 'dev-15',
    category: 'Build-in-Public Logs',
    lang: 'EN',
    title: 'Next Milestone: Anchor Audits',
    tone: 'Forward Looking',
    shareUrlTarget: 'predict',
    body: `Frontend MVP & Blinks: DONE.
Ecosystem Screener: DONE.
Next up at 250 SOL Tier 1: Audited Solana Anchor programs for trustless LMSR & 0–100 Attention vaults.

Track progress: {PREDICT_URL}`,
  },

  // =========================================================================
  // 7. BAHASA MELAYU & MY (15)
  // =========================================================================
  {
    id: 'bm-01',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Pelancaran Crowdfund Sovereign Predict',
    tone: 'Rasmi & Padu',
    shareUrlTarget: 'predict',
    body: `Crowdfund rasmi Sovereign Predict kini dibuka di rangkaian Solana!

Platform Dual-Engine (LMSR Binary + Pasaran Indeks Perhatian 0–100):
• 0.5 SOL (Early Scout): 0% yuran 3 bulan + 1.5x Mata
• 5 SOL (Market Architect): 0% yuran 12 bulan + Akses VIP Sovereign Screener
• 25+ SOL (Founding Backer): 0% yuran seumur hidup + Perkongsian Hasil SOL

Sokong sekarang: {PREDICT_URL}`,
  },
  {
    id: 'bm-02',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Ekosistem Screener -> Predict',
    tone: 'Bukti Ekosistem',
    shareUrlTarget: 'screener',
    body: `Kami bukan sekadar bina 1 projek, tapi ekosistem bersepadu di Solana:

1. Sovereign Screener = Kesan token & naratif yang sedang trending
2. Butang "Bet on Attention" = Terus bawa ke Sovereign Predict untuk dagang indeks perhatian 0–100

Cuba sekarang: {SCREENER_URL}`,
  },
  {
    id: 'bm-03',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Pendek Untuk X (BM <=280)',
    tone: 'Ringkas Padat',
    shareUrlTarget: 'blink',
    body: `Kesan peluang di Sovereign Screener -> Tekan "Bet on Attention" -> Dagang indeks perhatian di Sovereign Predict.

Sokong crowdfund terus melalui Solana Blink (dari 0.5 SOL): {BLINK_URL}`,
  },
  {
    id: 'bm-04',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Tawaran 5 SOL Market Architect',
    tone: 'Fokus Nilai VIP',
    shareUrlTarget: 'architect',
    body: `Peringkat paling berbaloi dalam crowdfund Sovereign Predict: 5 SOL (Market Architect).

Apa yang anda dapat terus?
✓ 0% yuran dagangan selama 12 bulan
✓ 2.5x pengganda mata ganjaran
✓ Akses VIP Sovereign Screener ({SCREENER_URL})

Pilih 5 SOL di sini: {ARCHITECT_URL}`,
  },
  {
    id: 'bm-05',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Kiraan Jimat Yuran (BM)',
    tone: 'Logik Trader',
    shareUrlTarget: 'predict',
    body: `Kalau anda trade $25,000 sebulan di platform ramalan dengan yuran 1.5%, anda rugi $375 sebulan ($4,500 setahun) hanya pada yuran.

Dengan peringkat 5 SOL Market Architect, yuran anda jadi 0% selama setahun + dapat akses VIP Sovereign Screener!

Kira penjimatan anda: {PREDICT_URL}`,
  },
  {
    id: 'bm-06',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Apa Itu Attention Index 0–100?',
    tone: 'Pendidikan Mudah',
    shareUrlTarget: 'predict',
    body: `Penat beli memecoin tapi asyik kena dev dump atau bundle sniper?

Di Sovereign Predict, anda boleh LONG atau SHORT kelajuan perhatian (0–100) sesuatu naratif crypto dengan leverage — tanpa perlu risau kontrak token rug pull.

Cuba demo percuma ($2,500): {PREDICT_URL}`,
  },
  {
    id: 'bm-07',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Program Rujukan Scout (?ref=)',
    tone: 'Ajak Komuniti',
    shareUrlTarget: 'predict',
    body: `Nak bantu sebar Sovereign Predict & rekod nama anda di carta Top Scouts on-chain?

Masukkan alamat wallet Solana anda untuk jana pautan ?ref= khas. Setiap sumbangan melalui link anda direkod kekal dalam Solana Memo!

Jana link Scout: {PREDICT_URL}`,
  },
  {
    id: 'bm-08',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: '3 Sasaran Dana Telus (250 / 500 / 1,000+ SOL)',
    tone: 'Ketelusan Dana',
    shareUrlTarget: 'predict',
    body: `Setiap SOL yang disumbangkan dipantau secara langsung di blockchain Solana:

• 250 SOL (Tier 1): Audit keselamatan Anchor & pelancaran Devnet
• 500 SOL (Tier 2): Kecairan awal LMSR & integrasi Oracle Pyth
• 1,000+ SOL (Tier 3): Pelancaran penuh Mainnet & Attention Perps

Semak baki langsung: {PREDICT_URL}`,
  },
  {
    id: 'bm-09',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Sembang Santai Builder Malaysia',
    tone: 'Santai & Jujur',
    shareUrlTarget: 'predict',
    body: `Ramai cakap nak buat projek Web3, tapi belum ada produk dah minta dana.

Kami siapkan dulu Sovereign Screener, Terminal MVP LMSR + Attention Perps, dan Solana Blink — barulah buka crowdfund secara telus.

Jemput cuba dulu sebelum nilai: {PREDICT_URL}`,
  },
  {
    id: 'bm-10',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Modal Kecil Pun Boleh Jadi Backer',
    tone: 'Inklusif',
    shareUrlTarget: 'predict',
    body: `Tak perlu tunggu ada 50 SOL baru boleh sertai awal.

Dengan 0.5 SOL sahaja (Early Scout), anda sudah unlock 0% yuran 3 bulan + 1.5x mata + lencana penyumbang on-chain yang boleh disemak pada bila-bila masa.

Sertai di sini: {PREDICT_URL}`,
  },
  {
    id: 'bm-11',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Semak Status Wallet On-Chain',
    tone: 'Bukti Langsung',
    shareUrlTarget: 'predict',
    body: `Semua penyumbang Sovereign Predict boleh semak status tier masing-masing secara automatik tanpa borang Google.

Hanya tampal alamat Phantom/Solflare anda di "Verify My Tier" untuk lihat jumlah SOL & ganjaran yang dibuka:
{PREDICT_URL}`,
  },
  {
    id: 'bm-12',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Peluang Untuk Trader Pump.fun',
    tone: 'Khas Degen MY',
    shareUrlTarget: 'screener',
    body: `Untuk trader Solana & Pump.fun:

Sovereign Screener tapis siap-siap Dev %, Bundle %, Top-10 holders dan co-buy smart money. Bila nampak token skor 80+, terus klik "Bet on Attention" untuk dagang momentumnya di Sovereign Predict!

{SCREENER_URL}`,
  },
  {
    id: 'bm-13',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Kad Flex Penyumbang 1200x675',
    tone: 'Sosial & Komuniti',
    shareUrlTarget: 'predict',
    body: `Dah pilih tier crowdfund anda? Jangan lupa muat turun Kad Flex PNG "Verified Solana Backer" terus dari portal Sovereign Predict dan kongsi di X atau Telegram!

Jana kad anda: {PREDICT_URL}`,
  },
  {
    id: 'bm-14',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Founding Backer 25+ SOL (Seumur Hidup)',
    tone: 'Pelabur Strategik',
    shareUrlTarget: 'predict',
    body: `Untuk penyumbang utama & pelabur awal (25+ SOL · Sovereign Founding Backer):

✓ 0% yuran dagangan SEUMUR HIDUP
✓ 4.0x Pengganda Mata
✓ Kelayakan Perkongsian Hasil Protokol (SOL Rev Share)

Lihat butiran penuh: {PREDICT_URL}`,
  },
  {
    id: 'bm-15',
    category: 'Bahasa Melayu & MY',
    lang: 'BM',
    title: 'Jom Uji Liga Demo $2,500 Percuma',
    tone: 'Ajakan Ringan',
    shareUrlTarget: 'predict',
    body: `Tak pasti macam mana LMSR Binary & Attention Perps berfungsi?

Masuk sahaja Terminal Demo Sovereign Predict — anda dapat $2,500 baki simulasi percuma untuk uji beli YES/NO & Long/Short indeks 0–100 tanpa risikokan duit sebenar:
{PREDICT_URL}`,
  },

  // =========================================================================
  // 8. TELEGRAM & ALPHA DROPS (15)
  // =========================================================================
  {
    id: 'tg-01',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Alpha Group Quick Brief',
    tone: 'Crisp TG Signal',
    shareUrlTarget: 'predict',
    body: `ALPHA RADAR: Sovereign Predict × Sovereign Screener (Solana)

• Screener (Live): {SCREENER_URL}
• Dual-Engine Predict Terminal (Live): {PREDICT_URL}
• Direct Blink: {BLINK_URL}

5 SOL Tier unlocks 12m 0% fees + 2.5x pts + VIP Screener access.`,
  },
  {
    id: 'tg-02',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Funding Arb + Predict Combo',
    tone: 'Quant Chat',
    shareUrlTarget: 'screener',
    body: `For anyone running funding arb or Polymarket spreads:

Check out the 5-tab suite in Sovereign Screener ({SCREENER_URL}) — and click "Bet on Attention" on any hot Solana narrative to open 0–100 perps in Sovereign Predict ({PREDICT_URL}).`,
  },
  {
    id: 'tg-03',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Trench Caller Alert Template',
    tone: 'Degen TG Style',
    shareUrlTarget: 'screener',
    body: `Trench check before aping blindly:
Run the mint through Sovereign Screener -> verify Dev/Bundle/Top10 gates -> hit "Bet on Attention" if you want leveraged exposure without spot slippage.

Screener: {SCREENER_URL}`,
  },
  {
    id: 'tg-04',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Early Points Farming Play',
    tone: 'Airdrop Hunters',
    shareUrlTarget: 'predict',
    body: `Early Points Play on Solana:

0.5 SOL = 1.5x Points + 0% fees 3m
5 SOL = 2.5x Points + 0% fees 12m + VIP Screener
25+ SOL = 4.0x Points + Lifetime 0% + SOL Rev Share

Verified on-chain via wallet lookup: {PREDICT_URL}`,
  },
  {
    id: 'tg-05',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Blink Drop for Group Chats',
    tone: '1-Line Share',
    shareUrlTarget: 'dial',
    body: `Testing Sovereign Predict's Solana Blink crowdfund card — clean 0.5 / 5 / 25 SOL instant tx preview on Dial.to: {DIAL_URL}`,
  },
  {
    id: 'tg-06',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Demo League Challenge',
    tone: 'Friendly Competition',
    shareUrlTarget: 'predict',
    body: `Challenge for the chat: open Sovereign Predict ({PREDICT_URL}), start with $2,500 demo balance, and see who can flip it highest on LMSR + 0–100 Attention Perps. Drop your Share PnL screenshot!`,
  },
  {
    id: 'tg-07',
    category: 'Telegram & Alpha Drops',
    lang: 'BM',
    title: 'Nota Ringkas Group Telegram MY',
    tone: 'TG Santai BM',
    shareUrlTarget: 'architect',
    body: `Update projek Solana tempatan yang dah live dua-dua produk:

1. Sovereign Screener: {SCREENER_URL}
2. Sovereign Predict: {PREDICT_URL}

Siapa nak lock 0% yuran setahun + akses VIP Screener melalui tier 5 SOL boleh tengok terus di sini: {ARCHITECT_URL}`,
  },
  {
    id: 'tg-08',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Cabal Radar Warning Share',
    tone: 'Safety Callout',
    shareUrlTarget: 'screener',
    body: `Reminder: Sovereign Screener's Smart-Money tab flags same-funder Sybil/Cabal snipes automatically before you become exit liquidity.

Free to run in browser: {SCREENER_URL}`,
  },
  {
    id: 'tg-09',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: '250 SOL Milestone Watch',
    tone: 'Tracker Update',
    shareUrlTarget: 'predict',
    body: `Watching Sovereign Predict's Tier 1 (250 SOL Audit Milestone) fill up on-chain.

Official treasury: {TREASURY}
Live tracker + Backer Wall: {PREDICT_URL}`,
  },
  {
    id: 'tg-10',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Scout Attribution Reminder',
    tone: 'Community Growth',
    shareUrlTarget: 'predict',
    body: `Tip for community scouts: always share your ?ref=YOUR_WALLET link when posting Sovereign Predict in Discords — every tx embeds your wallet via Solana Memo so your referrals count on-chain.

{PREDICT_URL}`,
  },
  {
    id: 'tg-11',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Polymarket Mispricing Link',
    tone: 'Arb Hunters',
    shareUrlTarget: 'screener',
    body: `Scanning Polymarket odds + live Solana narrative momentum side-by-side inside Sovereign Screener: {SCREENER_URL}`,
  },
  {
    id: 'tg-12',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Custom Poll Link Drop',
    tone: 'Group Debate',
    shareUrlTarget: 'predict',
    body: `Settle the debate in this chat with an actual LMSR market — spin up a YES/NO poll on Sovereign Predict and drop the ?market= link right back here: {PREDICT_URL}`,
  },
  {
    id: 'tg-13',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Mobile Wallet QR Ready',
    tone: 'Solana Mobile / Saga',
    shareUrlTarget: 'predict',
    body: `On Phantom Mobile or Seeker? Scan the live Solana Pay QR or open the Blink directly to check Sovereign Predict's crowdfund tiers: {PREDICT_URL}`,
  },
  {
    id: 'tg-14',
    category: 'Telegram & Alpha Drops',
    lang: 'EN',
    title: 'Founding Backer Cohort Ping',
    tone: 'Angel / Syndicate',
    shareUrlTarget: 'predict',
    body: `For syndicates & angel scouts looking at early Solana prediction infra: 25+ SOL Founding Backer locks lifetime 0% fees, 4x points, and SOL rev-share eligibility. Docs & live MVP inside: {PREDICT_URL}`,
  },
  {
    id: 'tg-15',
    category: 'Telegram & Alpha Drops',
    lang: 'BM',
    title: 'Ringkasan Butang Bet on Attention (TG)',
    tone: 'Showcase Produk',
    shareUrlTarget: 'screener',
    body: `Fungsi baru live: Di Sovereign Screener ({SCREENER_URL}), setiap token trending sekarang ada butang "Bet on Attention" yang terus buka Sovereign Predict dengan skor 0–100 token tersebut!`,
  },

  // =========================================================================
  // 9. SUPERTEAM & GRANTS (15)
  // =========================================================================
  {
    id: 'grant-01',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Superteam RFS Alignment Pitch',
    tone: 'Grant Application',
    shareUrlTarget: 'predict',
    body: `Built for the Solana ecosystem & Superteam RFS thesis:

Sovereign Predict combines Hanson's LMSR Binary AMM + 0–100 Attention Index Perps, natively wired to Sovereign Screener ({SCREENER_URL}) and Solana Actions Blinks ({BLINK_URL}).

Live MVP & Docs: {PREDICT_URL}`,
  },
  {
    id: 'grant-02',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Why Solana Needs Dual-Engine Prediction',
    tone: 'Ecosystem Thesis',
    shareUrlTarget: 'predict',
    body: `Polymarket proved demand for binary event odds, but crypto-native traders mostly trade NARRATIVE VELOCITY.

Sovereign Predict brings both to Solana: continuous LMSR binary odds + 0–100 Attention Index Perps fed by Sovereign Screener.

Whitepaper & Demo: {PREDICT_URL}`,
  },
  {
    id: 'grant-03',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Blinks-Native Distribution',
    tone: 'Solana Tech Fit',
    shareUrlTarget: 'dial',
    body: `Prediction markets shouldn't require 6 clicks across bridges and popups.

Sovereign Predict ships with native Solana Actions v2.2.1 Blinks (/actions.json + /api/actions/crowdfund) so users can execute directly from X feeds.

Dial.to preview: {DIAL_URL}`,
  },
  {
    id: 'grant-04',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Superteam MY Builder Showcase',
    tone: 'Regional Pride',
    shareUrlTarget: 'predict',
    body: `Shipping from Malaysia for the global Solana ecosystem:

• Sovereign Predict — Dual-Engine LMSR & Attention Terminal ({PREDICT_URL})
• Sovereign Screener — 5-Module Alpha & Cabal Detector ({SCREENER_URL})

100% live, open to test, zero vaporware.`,
  },
  {
    id: 'grant-05',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Complete Ecosystem Funnel',
    tone: 'Investor Deck Summary',
    shareUrlTarget: 'screener',
    body: `Acquisition -> Discovery -> Execution:

1. X Blinks & Dynamic OG Cards acquire traders in-feed
2. Sovereign Screener retains traders with daily token/funding analytics
3. "Bet on Attention" converts screener views into Sovereign Predict volume

{SCREENER_URL}`,
  },
  {
    id: 'grant-06',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Transparent Use of Funds',
    tone: 'Grant Governance',
    shareUrlTarget: 'predict',
    body: `How our 1,000 SOL Build Grant / Crowdfund deploys capital:
• 40% Core Anchor Audits & Smart Contracts
• 30% Initial LMSR & Attention Market Liquidity
• 20% Pyth & Social Velocity Oracle Infra
• 10% Community Bounties & Scout Incentives

Inspect full roadmap: {PREDICT_URL}`,
  },
  {
    id: 'grant-07',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Why Builders Love Our Stack',
    tone: 'Developer Ecosystem',
    shareUrlTarget: 'predict',
    body: `Clean, verifiable Solana engineering:
• Log-sum-exp LMSR solver
• Memo-attributed on-chain referrals
• Batched RPC leaderboard indexing
• Cross-app "Bet on Attention" deep-links

Test the terminal & inspect docs: {PREDICT_URL}`,
  },
  {
    id: 'grant-08',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Solving Cold-Start Liquidity',
    tone: 'Protocol Design',
    shareUrlTarget: 'predict',
    body: `Every new prediction protocol dies from cold-start orderbooks.

Sovereign Predict solves this on two fronts: LMSR continuous pricing guarantees instant fills from day 1, and Sovereign Screener brings existing Solana trader eyeballs into every market.

{PREDICT_URL}`,
  },
  {
    id: 'grant-09',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Hybrid Utility Tokenomics',
    tone: 'Investor Alignment',
    shareUrlTarget: 'predict',
    body: `Instead of empty emissions, Sovereign Predict ties backer tiers to real protocol utility: fee waivers (3m / 12m / lifetime), Sovereign Screener VIP access, points multipliers, and SOL revenue-share eligibility at 25+ SOL.

{PREDICT_URL}`,
  },
  {
    id: 'grant-10',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'One-Pager Summary for Angels',
    tone: 'Executive Brief',
    shareUrlTarget: 'predict',
    body: `Project: Sovereign Predict + Sovereign Screener
Chain: Solana
Product: LMSR Binary Markets + 0–100 Attention Index Perps + Token Screener
Status: Live MVP, Blinks, Backer Leaderboard & Closed-Loop Routing
Raise: 250 / 500 / 1,000+ SOL Milestones

{PREDICT_URL}`,
  },
  {
    id: 'grant-11',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Bilingual SEA Market Edge',
    tone: 'Distribution Moat',
    shareUrlTarget: 'predict',
    body: `Southeast Asia is one of Solana's fastest-growing retail trading corridors — yet almost every DeFi terminal ignores local language onboarding.

Sovereign Predict ships full English + Bahasa Melayu tier & growth tooling out of the box.

{PREDICT_URL}`,
  },
  {
    id: 'grant-12',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Ready for Solana Colosseum / Grants',
    tone: 'Milestone Ready',
    shareUrlTarget: 'predict',
    body: `Whether you're a Superteam reviewer, Solana ecosystem angel, or community scout — everything is testable in 30 seconds with zero sign-up wall:

Terminal + Whitepaper + Pitch Deck + Blink: {PREDICT_URL}`,
  },
  {
    id: 'grant-13',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Screener as Top-of-Funnel',
    tone: 'Business Model',
    shareUrlTarget: 'screener',
    body: `CAC in crypto trading apps is brutal.

By owning Sovereign Screener ({SCREENER_URL}) as a free high-utility discovery terminal, Sovereign Predict acquires high-intent Solana traders organically at near-zero CAC.`,
  },
  {
    id: 'grant-14',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Audit-First Mainnet Discipline',
    tone: 'Security First',
    shareUrlTarget: 'predict',
    body: `We refuse to rush unaudited Anchor pools onto Mainnet with user funds.

Tier 1 (250 SOL) funds full third-party security review before Mainnet LMSR & Attention Vaults unlock. Back safe Solana DeFi: {PREDICT_URL}`,
  },
  {
    id: 'grant-15',
    category: 'Superteam & Grants',
    lang: 'EN',
    title: 'Short Grant Pitch <=280',
    tone: 'Punchy <=280',
    shareUrlTarget: 'predict',
    body: `Two live Solana apps, one closed loop:
Sovereign Screener (spot alpha) -> "Bet on Attention" -> Sovereign Predict (LMSR Binary + 0–100 Attention Perps).

Built in public, Blink-ready: {PREDICT_URL}`,
  },

  // =========================================================================
  // 10. VIRAL HOOKS & POLLS (15)
  // =========================================================================
  {
    id: 'vir-01',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Contrarian Take on Memecoins',
    tone: 'Quote-Bait',
    shareUrlTarget: 'predict',
    body: `Unpopular opinion: 90% of memecoin traders don't actually want to hold spot bags — they want to trade how much ATTENTION a meme gets over the next 48 hours.

That's why we built 0–100 Attention Perps on Solana: {PREDICT_URL}`,
  },
  {
    id: 'vir-02',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Reply With Your Score Poll',
    tone: 'Engagement Hook',
    shareUrlTarget: 'predict',
    body: `What's the current 0–100 Attention Index for AI Agents on Solana right now?

A) < 40 (cooled off)
B) 40–70 (accumulating)
C) 75+ (about to rip)

Trade the index in our free simulator: {PREDICT_URL}`,
  },
  {
    id: 'vir-03',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Binary vs Attention Question',
    tone: 'Community Poll',
    shareUrlTarget: 'predict',
    body: `If you had $1,000 in a Solana prediction terminal today, which engine are you trading first?

1. Binary YES/NO Markets (LMSR)
2. 0–100 Attention Index Perps (up to 5x)

Test both side-by-side: {PREDICT_URL}`,
  },
  {
    id: 'vir-04',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Stop Paying 1.5% Fees',
    tone: 'Pain Point Hook',
    shareUrlTarget: 'architect',
    body: `If you're an active prediction market trader paying 1.5%–2% per fill, you're leaving thousands on the table every quarter.

Back 5 SOL once on Sovereign Predict -> 0% taker fees for 12 months + VIP Screener: {ARCHITECT_URL}`,
  },
  {
    id: 'vir-05',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Drop Your Wallet For Scout Link',
    tone: 'Reply Magnet',
    shareUrlTarget: 'predict',
    body: `Building the Genesis Scout army for Sovereign Predict.

Generate your personal ?ref= Scout link in 5 seconds, share the Blink on X, and get permanently attributed on-chain via Solana Memo:
{PREDICT_URL}`,
  },
  {
    id: 'vir-06',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Show Me A Better Solana Loop',
    tone: 'Bold Challenge',
    shareUrlTarget: 'screener',
    body: `Spot an 85/100 token on Sovereign Screener -> click "Bet on Attention" -> open a 3x LONG on its 0–100 Attention Index in Sovereign Predict.

Show me a cleaner 2-app Solana workflow live today: {SCREENER_URL}`,
  },
  {
    id: 'vir-07',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Why Most Crowdfunds Fail',
    tone: 'Storytelling',
    shareUrlTarget: 'predict',
    body: `Most Web3 crowdfunds fail because they give backers zero reason to care after sending SOL.

We give backers immediate utility (VIP Sovereign Screener), 0% trading fees, a live on-chain leaderboard, and a downloadable Flex Card.

{PREDICT_URL}`,
  },
  {
    id: 'vir-08',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: '1-Second Market Pitch',
    tone: 'Ultra Short <=280',
    shareUrlTarget: 'predict',
    body: `DexScreener meets Polymarket meets Perps — natively on Solana.

Explore Sovereign Screener + Sovereign Predict: {PREDICT_URL}`,
  },
  {
    id: 'vir-09',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Which Narrative Next Week?',
    tone: 'Market Debate',
    shareUrlTarget: 'predict',
    body: `Pick ONE Solana narrative that hits 85+ on the Attention Index next week:
• AI Agents
• Solana DeFi / Firedancer
• Meme Supercycle
• Blinks & SocialFi

Create or trade the market live: {PREDICT_URL}`,
  },
  {
    id: 'vir-10',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Audit Before Hype Rule',
    tone: 'Trust Signal',
    shareUrlTarget: 'predict',
    body: `Tired of unaudited contracts draining wallets?

Our Tier 1 (250 SOL) crowdfund milestone goes straight into Anchor security audits & Devnet verification before Mainnet launch.

Read the breakdown: {PREDICT_URL}`,
  },
  {
    id: 'vir-11',
    category: 'Viral Hooks & Polls',
    lang: 'BM',
    title: 'Soalan Pedas Trader Crypto MY',
    tone: 'Hook BM <=280',
    shareUrlTarget: 'predict',
    body: `Jujur tanya: berapa kali dah terkena beli coin trending tapi dev sempat dump dulu?

Apa kata kali ni trade terus Indeks Perhatian (0–100) di Sovereign Predict? Cuba demo $2,500 percuma: {PREDICT_URL}`,
  },
  {
    id: 'vir-12',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Bookmark This Toolkit',
    tone: 'Utility Value',
    shareUrlTarget: 'screener',
    body: `Bookmark these two free Solana tabs before the next market wave:

1. Sovereign Screener (Token safety + Co-buy radar + Polymarket/Funding arb): {SCREENER_URL}
2. Sovereign Predict (LMSR Binary + 0–100 Attention Perps): {PREDICT_URL}`,
  },
  {
    id: 'vir-13',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'If You Missed Early Perp DEXs',
    tone: 'FOMO Framing',
    shareUrlTarget: 'predict',
    body: `Early users of Solana perp DEXs who showed up before audits & Mainnet got rewarded the hardest.

Sovereign Predict is in Genesis Crowdfund right now — starting at 0.5 SOL with up to 4.0x points multipliers:
{PREDICT_URL}`,
  },
  {
    id: 'vir-14',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Rate Our Dual-App UI',
    tone: 'Feedback Magnet',
    shareUrlTarget: 'predict',
    body: `Obsidian-neon dark mode, live LMSR curve math, 0–100 Attention sparklines, and 1-click "Bet on Attention" routing from Sovereign Screener.

Honest feedback from Solana builders & traders welcome: {PREDICT_URL}`,
  },
  {
    id: 'vir-15',
    category: 'Viral Hooks & Polls',
    lang: 'EN',
    title: 'Daily Shipping Thread Starter',
    tone: 'Thread Opener',
    shareUrlTarget: 'predict',
    body: `How we built a 2-app Solana Prediction & Alpha Screener ecosystem (and how you can back or test it in 60 seconds):

A short thread 🧵👇
{PREDICT_URL}`,
  },
];
