  // Swap this single URL when your live Loophouse portal link is ready:
export const LOOPHOUSE_REGISTRATION_URL = 'https://loophouse.example.com/builders-challenge/register';

export const TRACKS = [
    { id: 'zkp', cat: 'crypto', title: 'Zero-knowledge proofs', desc: 'Prove things without revealing them.', focusAreas: ['zk-SNARKs / zk-STARKs', 'Private credential verification', 'Anonymous voting & auth'] },
    { id: 'security', cat: 'crypto', title: 'Smart contract security', desc: 'Find, prevent, and fix vulnerabilities.', focusAreas: ['Static & dynamic analyzers', 'Reentrancy & access-control guards', 'Formal verification tooling'] },
    { id: 'defi', cat: 'apps', title: 'DeFi', desc: 'Open finance that anyone can use.', focusAreas: ['Micro-lending & savings', 'Transparent liquidity pools', 'On-chain risk scoring'] },
    { id: 'identity', cat: 'crypto', title: 'Digital identity', desc: 'Self-owned credentials and login.', focusAreas: ['Decentralized identifiers (DID)', 'Verifiable student credentials', 'Passwordless wallet auth'] },
    { id: 'supply', cat: 'apps', title: 'Supply chain', desc: 'Track goods with tamper-proof records.', focusAreas: ['Provenance attestations', 'Cold-chain audit logs', 'Counterfeit verification'] },
    { id: 'health', cat: 'apps', title: 'Healthcare data', desc: 'Share records while protecting privacy.', focusAreas: ['Consent-gated patient records', 'Encrypted diagnostics sharing', 'Audit trails for clinics'] },
    { id: 'voting', cat: 'apps', title: 'Voting and governance', desc: 'Transparent, verifiable decisions.', focusAreas: ['Campus & DAO governance', 'Quadratic voting interfaces', 'Tamper-evident tallying'] },
    { id: 'crosschain', cat: 'crypto', title: 'Cross-chain tools', desc: 'Connect separate blockchains safely.', focusAreas: ['Message verification bridges', 'Unified state queries', 'Multi-chain key management'] },
    { id: 'ownership', cat: 'apps', title: 'Digital ownership', desc: 'NFTs, licenses, and creator rights.', focusAreas: ['Programmable IP licensing', 'Royalty distribution', 'Verifiable digital collectibles'] },
    { id: 'pqc', cat: 'crypto', title: 'Post-quantum crypto', desc: 'Prepare for the next era of security.', focusAreas: ['Lattice-based signatures', 'Quantum-safe key exchange', 'Hybrid migration wrappers'] },
    { id: 'tooling', cat: 'crypto', title: 'Developer tooling', desc: 'Make building on-chain easier.', focusAreas: ['Local testnets & debuggers', 'Gas & ABI visualizers', 'SDKs & starter templates'] },
    { id: 'social', cat: 'apps', title: 'Social good', desc: 'Blockchain for education, aid, and climate.', focusAreas: ['Transparent grant tracking', 'Verified carbon credits', 'Open scholarship distribution'] }
  ];

export const STARS = [
    { left: '6%', top: '12%', size: 4, color: '#ffd24a', duration: '2.2s', delay: '0s', kind: 'pixel' },
    { left: '11%', top: '24%', size: 3, color: '#cfe9ff', duration: '3.1s', delay: '0.7s', kind: 'pixel' },
    { left: '16%', top: '10%', size: 3, color: '#3fd0ff', duration: '2.6s', delay: '1.2s', kind: 'pixel' },
    { left: '21%', top: '34%', size: 4, color: '#ffd24a', duration: '3.4s', delay: '0.4s', kind: 'cross' },
    { left: '28%', top: '14%', size: 3, color: '#cfe9ff', duration: '2.4s', delay: '1.6s', kind: 'pixel' },
    { left: '35%', top: '8%', size: 4, color: '#3fd0ff', duration: '3.8s', delay: '0.9s', kind: 'pixel' },
    { left: '42%', top: '15%', size: 3, color: '#ffd24a', duration: '2.1s', delay: '1.9s', kind: 'pixel' },
    { left: '49%', top: '9%', size: 3, color: '#cfe9ff', duration: '2.9s', delay: '0.3s', kind: 'pixel' },
    { left: '57%', top: '13%', size: 4, color: '#3fd0ff', duration: '3.2s', delay: '1.1s', kind: 'pixel' },
    { left: '64%', top: '8%', size: 3, color: '#ffd24a', duration: '2.5s', delay: '0.6s', kind: 'cross' },
    { left: '71%', top: '17%', size: 3, color: '#cfe9ff', duration: '3.6s', delay: '1.4s', kind: 'pixel' },
    { left: '77%', top: '29%', size: 4, color: '#3fd0ff', duration: '2.3s', delay: '0.2s', kind: 'pixel' },
    { left: '83%', top: '11%', size: 4, color: '#ffd24a', duration: '2.8s', delay: '1.7s', kind: 'pixel' },
    { left: '89%', top: '21%', size: 3, color: '#cfe9ff', duration: '3.3s', delay: '0.8s', kind: 'pixel' },
    { left: '94%', top: '14%', size: 4, color: '#3fd0ff', duration: '2.7s', delay: '1.3s', kind: 'pixel' },
    { left: '8%', top: '42%', size: 3, color: '#ffd24a', duration: '3.0s', delay: '1.5s', kind: 'pixel' },
    { left: '19%', top: '52%', size: 3, color: '#3fd0ff', duration: '2.4s', delay: '0.5s', kind: 'pixel' },
    { left: '81%', top: '44%', size: 3, color: '#ffd24a', duration: '3.5s', delay: '1.0s', kind: 'pixel' },
    { left: '91%', top: '38%', size: 3, color: '#cfe9ff', duration: '2.2s', delay: '1.8s', kind: 'pixel' }
  ];

export const RESOURCES = {
    rulebook: {
      title: 'Rulebook',
      subtitle: 'Official guidelines for Builders Challenge participants',
      items: [
        { heading: 'Individual Participation Only', detail: 'Open to all students competing solo. Each participant registers individually on Loophouse and submits their own project.' },
        { heading: 'Original Work & Open Source', detail: 'All core code, smart contracts, or circuits must be written independently during the build window. Open-source libraries are allowed with attribution.' },
        { heading: 'Judging Rubric', detail: 'Projects are evaluated on Cryptographic/Technical Rigor, Real-World Impact, Security Design, and Live Demo Clarity.' }
      ]
    },
    starter: {
      title: 'Starter guides',
      subtitle: 'Recommended foundations for solo Web3 & cryptography builders',
      items: [
        { heading: 'Zero-Knowledge & Privacy Primer', detail: 'Explore Circom, Noir, and commitment schemes to prove eligibility or state transitions without leaking raw inputs.' },
        { heading: 'Smart Contract Security Checklist', detail: 'Use checks-effects-interactions patterns, role-based access control, and automated test suites before demoing.' },
        { heading: 'Frontend & Wallet Integration', detail: 'Keep user flows fast and legible: clear transaction previews, deterministic error handling, and verifiable receipts.' }
      ]
    },
    community: {
      title: 'Community',
      subtitle: 'Connect with RBU × Blockchain organizers and fellow solo builders',
      items: [
        { heading: 'Builder Lobby & Announcements', detail: 'Join the RBU × Blockchain Discord to get track announcements, Loophouse updates, and kickoff reminders.' },
        { heading: 'Mentor Office Hours', detail: 'Weekly architecture clinics during the build phase to review threat models, proof circuits, and demo scripts.' },
        { heading: 'Demo Day Prep', detail: 'Practice your 4-minute live solo walkthrough with mentors prior to presenting to the final judging panel.' }
      ]
    }
  };


// Challenge start (India time). Change this date and the countdown updates by itself.
export const EVENT_START = '2027-01-01T00:00:00+05:30';

// Timeline steps. date: 'YYYY-MM-DD' or null (shows "Date to be announced").
export const TIMELINE = [
  { title: 'Challenge starts', date: '2027-01-01', desc: 'The Builders Challenge begins. Registrations and track selection happen on Loophouse.' },
  { title: 'Registrations close', date: null, desc: 'Last day to sign up individually on the Loophouse registration portal.' },
  { title: 'Problem Statement Display', date: null, desc: 'The official problem statement is revealed. Read it carefully and plan your solution before you start building.' },
  { title: 'Project Submission', date: null, desc: 'Submit your finished project before the deadline so the judges can review what you built.' },
  { title: 'Leaderboard and Ranking', date: null, desc: 'Judges review every submission, and the final leaderboard with the top rankings is announced.' },
];
