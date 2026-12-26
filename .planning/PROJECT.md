# Autonomous Vibe Coding Overlord

## What This Is

A unified autonomous development studio that integrates Polymarket trading pipelines, Mythos SEO agents, and Hermes reasoning engines into a single master agent with universal system access. It enables cross-project analysis, global maintenance, and autonomous task execution without manual intervention.

## Core Value

Universal autonomous orchestration across trading, SEO, and coding domains.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Unified dashboard for cross-project monitoring
- [ ] Integration with Polymarket trading pipeline (Stake.com API)
- [ ] Integration with Mythos SEO agent toolkit
- [ ] Hermes-powered reasoning engine for decision making
- [ ] Global system maintenance and health checks

### Out of Scope

- [Direct real-money trading without simulation first] — Risk management
- [Social media automation] — Outside initial core domains

## Context

- **Environment**: Windows machine with VS Code and Cline.
- **Tech Stack**: NVIDIA NIM API (Llama 3.3 70B), Node.js, Git.
- **Background**: Migration of cricket trading system to Stake.com GraphQL API; integration of SEO analysis tools.

## Constraints

- **API Model**: Must use `meta/llama-3.3-70b-instruct` on NVIDIA NIM for reliable tool-calling.
- **Universal Access**: Requires shell and filesystem permissions across the host system.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use NVIDIA Llama 3.3 70B | Superior reasoning and stable tool-calling compared to 3.2 vision models. | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-07 after initialization*
