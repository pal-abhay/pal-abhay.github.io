export const profile = {
  name: "Abhay Kumar Pal",
  location: "London, United Kingdom",
  email: "abhaykumarpal22@gmail.com",
  linkedin: "https://www.linkedin.com/in/abhay-kumar-pal/",
  cvFile: "/Abhay-Kumar-Pal-CV.pdf",
  callsign: "AKP-01",
  headline: "Operating the rails of digital assets.",
  subheadline:
    "I run on-chain fund operations the way a regulated desk runs settlements — segregated wallets, multisig approvals, monitored protocols, reconciled to the cent. Crypto-native execution with institutional muscle memory.",
  positioning:
    "On-chain fund infrastructure · Wallet & multisig governance · Reconciliations & controls · Token launch operations",
  signature:
    "5 yrs · 200+ txs · 100% accuracy · $5M+ flows · 30+ launches · 0 incidents",
};

// Mock terminal feed — illustrative, not live data
export const terminalFeed = [
  { t: "09:41:22", tag: "TX", chain: "BTC", text: "Treasury → LP-02 · 2.40 BTC · confirmed (3/3)", status: "ok" },
  { t: "09:38:10", tag: "MULTISIG", chain: "ETH", text: "2-of-3 approved · 410k USDC · reserves rebalance", status: "ok" },
  { t: "09:31:55", tag: "RECON", chain: "—", text: "Wallets 35/35 matched · books vs. on-chain · Δ 0.00", status: "ok" },
  { t: "09:22:08", tag: "MONITOR", chain: "ETH", text: "Aave health factor 2.41 · within band", status: "ok" },
  { t: "09:14:33", tag: "GAS", chain: "ETH", text: "Base fee 14 gwei · queued 2 ops to next block", status: "warn" },
  { t: "09:02:17", tag: "LAUNCH", chain: "BTC", text: "Day-30 review · $10M peak MC · 100 BTC volume", status: "ok" },
];

export const heroStats = [
  { value: "200+", label: "On-chain transactions executed" },
  { value: "100%", label: "Settlement accuracy" },
  { value: "$5M+", label: "Capital flows supported" },
  { value: "30+", label: "Multi-chain token launches" },
  { value: "35+", label: "Wallets reconciled" },
];

export const tickerItems = [
  "BTC · Ordinals · Runes",
  "EVM · L2s · DeFi protocols",
  "2-of-3 · 3-of-5 multisig",
  "Hot / Warm / Cold segregation",
  "Aave · Maple · Yearn · Pendle",
  "$2M multisig treasury transfers",
  "1,000+ on-chain operations monitored",
  "$10M peak market cap launch",
  "100 BTC trading volume in 30 days",
  "TCS Quartz · Enterprise DLT",
];

export const differentiators = [
  {
    code: "01",
    title: "On-Chain Execution",
    summary:
      "Hands-on operator across Bitcoin and EVM ecosystems. Transactions, reallocations, protocol interactions — settled cleanly.",
    points: [
      "200+ high-value transactions, 100% settlement accuracy",
      "Gas, confirmations, failures monitored at scale",
      "Bitcoin-native launch reaching $10M peak market cap",
    ],
  },
  {
    code: "02",
    title: "Wallet & Multisig Infrastructure",
    summary:
      "Designed segregation frameworks and approval workflows that keep treasuries safe without slowing the desk.",
    points: [
      "Hot / Warm / Cold architecture across 10 core wallets",
      "2-of-3 and 3-of-5 multisig flows on 50+ wallets",
      "Signer separation and approval governance",
    ],
  },
  {
    code: "03",
    title: "Liquidity & Capital Operations",
    summary:
      "Moves capital between treasury, pools and venues with controls, reconciliation and visibility built in.",
    points: [
      "$5M+ in asset flows orchestrated end-to-end",
      "Liquidity dashboards across 30+ token programs",
      "Reconciled 35+ wallets, 5+ venues, 5+ protocols",
    ],
  },
  {
    code: "04",
    title: "Enterprise Process Discipline",
    summary:
      "Brings TCS-grade business analysis to crypto-native chaos: SOPs, runbooks, controls, and clear stakeholder language.",
    points: [
      "50+ workshops led across transformation programs",
      "30+ SOPs covering distributions, vesting, governance",
      "Worked on TCS Quartz — enterprise-grade DLT",
    ],
  },
];

export const impact = [
  {
    metric: "$10M",
    label: "Peak market cap",
    title: "Bitcoin-native launch — operational lead",
    body: "Owned the operational delivery for a Bitcoin-native launch that reached $10M peak market cap and 100 BTC trading volume in 30 days. Coordinated wallet ops, liquidity, monitoring and exception handling end-to-end.",
    tags: ["Bitcoin", "Launch ops", "Liquidity"],
  },
  {
    metric: "200+",
    label: "Transactions · 100% accuracy",
    title: "On-chain execution at institutional accuracy",
    body: "Executed and validated 200+ high-value transactions across BTC and EVM ecosystems for liquidity provisioning, reallocations and protocol interactions, delivering 100% settlement accuracy across 1,000+ on-chain operations.",
    tags: ["Execution", "Reconciliation", "Controls"],
  },
  {
    metric: "30+",
    label: "Multi-chain token launches",
    title: "Token launch operations across 5+ networks",
    body: "Supported 30+ multi-chain token launches across 5+ networks and exchanges. Built monitoring dashboards for liquidity depth, slippage, volume, wallet concentration and risk signals.",
    tags: ["Token ops", "Dashboards", "Risk"],
  },
  {
    metric: "$5M+",
    label: "Capital flows orchestrated",
    title: "Treasury → pools → venues, with controls",
    body: "Moved $5M+ between treasury wallets, liquidity pools and exchanges using approval workflows, signer separation and reconciliation against internal books and external statements.",
    tags: ["Treasury", "Multisig", "Recon"],
  },
  {
    metric: "50+",
    label: "Workshops · enterprise BA",
    title: "Business analysis at TCS — R&D and transformation",
    body: "Led 50+ requirements and solution-design workshops, defined 20+ use cases and target-state components, analysed 10+ RFx, and worked on TCS Quartz — TCS' enterprise-grade DLT solution.",
    tags: ["BA", "Workshops", "DLT"],
  },
];

export const experience = [
  {
    company: "Snipertex",
    role: "DeFi Operations Analyst — On-Chain Fund Infrastructure",
    period: "2024 — 2025",
    location: "Remote",
    mission:
      "Run on-chain fund infrastructure with institutional discipline: clean execution, segregated wallets, monitored protocols, reconciled books.",
    responsibilities: [
      "Executed and validated 200+ high-value on-chain transactions across BTC and EVM ecosystems",
      "Designed wallet segregation across treasury, liquidity and reserves (hot / warm / cold) on 10 core wallets",
      "Managed 2-of-3 multisig approval workflows for sensitive treasury transfers worth $2M",
      "Reconciled balances across 35+ wallets, 5+ venues (CEX/DEX) and 5+ protocol positions",
      "Monitored confirmations, gas, failed txs and settlement outcomes across 1,000+ operations",
      "Tracked governance, liquidity and smart contract risk across Aave, Maple, Yearn, Pendle",
      "Led operational delivery for a BTC-native launch — $10M peak market cap, 100 BTC volume in 30 days",
    ],
    outcomes: ["100% settlement accuracy", "$2M multisig flows", "$10M launch market cap"],
    stack: ["Bitcoin", "EVM", "Multisig", "Etherscan", "Mempool", "Python"],
  },
  {
    company: "Anypad",
    role: "Head of Operations — Digital Assets Infrastructure",
    period: "2021 — 2023",
    location: "Remote",
    mission:
      "Build the operating layer for token launches: treasury, liquidity, governance, signer controls and investor-facing workflows.",
    responsibilities: [
      "Supported 30+ multi-chain token launches across 5+ networks and exchanges",
      "Managed $5M+ in flows between treasury wallets, liquidity pools and exchanges",
      "Built monitoring dashboards across 30+ programs — liquidity depth, slippage, volume, concentration",
      "Established approval workflows and signer-separation across 50+ wallets (2-of-3, 3-of-5 multisig)",
      "Escalated 20+ failed txs, anomalies and protocol risk events with remediation",
      "Worked with engineering to harden smart contract controls and automate liquidity management",
      "Maintained 30+ SOPs covering distributions, incentives, vesting, governance and investor milestones",
    ],
    outcomes: ["30+ launches", "50+ wallets governed", "$5M+ flows"],
    stack: ["EVM", "Multisig", "DEX/CEX", "Dashboards", "SOPs"],
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Business Analyst — R&D",
    period: "2019 — 2021",
    location: "India",
    mission:
      "Translate ambiguous enterprise problems into structured requirements, target-state architecture and delivery-ready artefacts.",
    responsibilities: [
      "Led 50+ requirements and solution-design workshops",
      "Defined 20+ use cases, workflows and target-state architecture components",
      "Analysed 10+ RFPs, RFQs and RFIs",
      "Built and maintained the central dashboard for the ABB-PG migration program",
      "Supported delivery of a fast-tracked transformation project on a 10-month timeline",
      "Worked on TCS Quartz — TCS' enterprise-grade DLT solution",
      "Produced 20+ compliance documents, control matrices and structured reporting packs",
    ],
    outcomes: ["50+ workshops", "TCS Quartz · DLT", "10-month transformation"],
    stack: ["BA", "Workshops", "Process design", "DLT", "Governance"],
  },
];

export const capabilities = [
  {
    code: "A",
    name: "DeFi / Digital Asset Operations",
    items: [
      "On-chain transaction execution",
      "Wallet architecture",
      "Hot / Warm / Cold segregation",
      "Multisig governance",
      "Treasury workflows",
      "Liquidity operations",
      "Token launch operations",
      "Protocol monitoring",
      "Operational risk controls",
      "Reconciliation processes",
    ],
  },
  {
    code: "B",
    name: "Networks / Ecosystems",
    items: [
      "Bitcoin",
      "Ordinals",
      "Runes",
      "Ethereum",
      "EVM ecosystems",
      "DeFi protocols",
      "AMMs",
      "DEXs",
    ],
  },
  {
    code: "C",
    name: "Analysis / Tooling",
    items: [
      "Python",
      "Pandas",
      "NumPy",
      "Excel",
      "Dashboarding",
      "On-chain analytics",
      "Etherscan",
      "Mempool",
      "Block explorers",
    ],
  },
  {
    code: "D",
    name: "Business Analysis / Delivery",
    items: [
      "Requirements gathering",
      "Process modelling",
      "Stakeholder management",
      "Workshop facilitation",
      "SOPs & runbooks",
      "Documentation",
      "Target operating model",
      "Agile delivery support",
      "Transformation programs",
    ],
  },
];

export const education = [
  {
    title: "MSc Blockchain in Business & Society",
    org: "Queen Mary University of London",
    note: "Distinction",
  },
  {
    title: "MBA — Marketing & Information Technology",
    org: "",
    note: "Distinction",
  },
  { title: "Bachelor of Technology", org: "", note: "" },
  { title: "Lean Six Sigma — Green Belt", org: "Certification", note: "" },
];

export const useCases = [
  "Build operational discipline for digital asset teams",
  "Improve wallet governance and transaction controls",
  "Support fund operations and treasury execution",
  "Create runbooks and scalable operating processes",
  "Manage token launch execution and liquidity workflows",
  "Strengthen reconciliation and exception handling",
  "Bridge product, ops, compliance, engineering and leadership",
  "Bring business analysis rigor to crypto-native environments",
];

export const recruiterPanel = {
  location: "London, United Kingdom",
  openTo: [
    "DeFi Operations",
    "Digital Asset Operations",
    "Crypto Operations",
    "Tokenization / RWA Operations",
    "Business Analyst (Digital Assets)",
  ],
  workAuth:
    "Graduate visa valid until January 2027 · eligible for sponsorship thereafter",
  markets: ["United Kingdom", "European Union", "Remote-friendly global crypto firms"],
  availability: "Available for interviews — responds same day",
};
