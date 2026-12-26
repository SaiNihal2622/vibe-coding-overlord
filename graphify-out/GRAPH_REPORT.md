# Graph Report - vibe-coding-overlord  (2026-12-21)

## Corpus Check
- 8 files · ~55,217 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 31 nodes · 34 edges · 3 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]

## God Nodes (most connected - your core abstractions)
1. `main()` - 7 edges
2. `StakeClient` - 7 edges
3. `StakeBrowser` - 5 edges
4. `checkHealth()` - 2 edges
5. `logCommand()` - 2 edges
6. `handleState()` - 2 edges
7. `handleTrading()` - 2 edges
8. `checkSystem()` - 2 edges
9. `handleVision()` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities

### Community 0 - "Community 0"
Cohesion: 0.46
Nodes (7): checkHealth(), checkSystem(), handleState(), handleTrading(), handleVision(), logCommand(), main()

### Community 1 - "Community 1"
Cohesion: 0.39
Nodes (1): StakeClient

### Community 2 - "Community 2"
Cohesion: 0.4
Nodes (1): StakeBrowser

## Knowledge Gaps
- **Thin community `Community 1`** (8 nodes): `stake.js`, `StakeClient`, `.cashoutBet()`, `.constructor()`, `.getBalance()`, `.getLiveCricket()`, `.placeBet()`, `.query()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 2`** (6 nodes): `browser.js`, `StakeBrowser`, `.close()`, `.constructor()`, `.gql()`, `.init()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._