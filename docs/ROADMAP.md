
# GeoQuest AI — Roadmap

## Overview

This roadmap outlines the incremental development of GeoQuest AI, from its technical foundation to a shipped MVP (v1.0.0) and beyond.

Each milestone corresponds to a tagged release with a defined scope. Broader development objectives may span multiple milestones.

The roadmap is a living document and may evolve as implementation progresses and new technical or gameplay requirements emerge.

## Versioning Convention

- `v0.1.0` – `v0.9.x`: pre-MVP, incremental milestones.
- `v1.0.0`: MVP complete.
- Post-1.0: standard semver (patch = fixes, minor = features, major = breaking changes).

## Development Milestones

### v0.1.0 — Project Foundation

Status: Completed

- Monorepo structure with pnpm workspaces and Turborepo.
- Next.js frontend and NestJS backend scaffolding.
- PostgreSQL and Redis through Docker Compose.
- Prisma database package, schema, and migrations.
- Shared TypeScript, ESLint, and Prettier configuration.
- Environment configuration and validation.
- Initial database seed and synchronization scripts.
- API versioning and Bruno testing workspace.

### v0.2.0 — Questions Module

Status: Completed

- Question creation, retrieval, modification, and soft deletion.
- Request validation and duplicate prevention.
- Pagination, filtering, searching, and sorting.
- Question DTOs and response mapping.
- Category and Country relationships.
- Bruno API testing.

### v0.3.0 — Reference Data

Status: In finalization

- Category API with controlled creation and stable slug-based lookups.
- Read-only Country API with ISO alpha-3 code lookups.
- Reference data seeding and synchronization through stable business identifiers.
- DTOs and response mapping.
- API validation and exception handling.
- Bruno API testing for Categories and Countries.

Known limitations:

- Jest currently encounters module compatibility issues when loading the shared database package.
- Existing NestJS-generated unit test specifications require updates.
- Meaningful Jest unit test coverage is deferred to v0.4.0.
- Additional geographical metadata is deferred to the Game Engine milestone.

### v0.4.0 — Testing Infrastructure & Unit Testing

Status: Planned

- Investigate and resolve Jest module compatibility issues.
- Establish a maintainable Jest and TypeScript testing configuration.
- Resolve existing testing configuration warnings.
- Establish reusable dependency mocking patterns.
- Implement meaningful unit tests for Questions, Categories, and Countries.
- Review the existing end-to-end testing configuration.
- Verify the complete Jest unit test suite.
- Execute existing Bruno regression tests.
- Document the testing architecture and development workflow.

The objective is to establish a reliable automated testing foundation before introducing authentication and complex gameplay logic.

### v0.5.0 — Authentication & Authorization

Status: Planned

- User authentication and identity management.
- User account lifecycle.
- Session and access management.
- Authorization and protected API endpoints.
- Role-based access where required.
- Restrict administrative content-management operations.
- Review account deletion and data privacy requirements.
- Unit and API testing for authentication and authorization.

### v0.6.0 — Game Engine

Status: Planned

- Authoritative game rules and game-state management.
- Game, GamePlayer, Turn, and Attempt lifecycle.
- Board and tile structure.
- Spinner and challenge selection.
- Country guessing and question answering.
- Player movement, scoring, and win conditions.
- Mode-based gameplay history persistence.
- Randomized country subset selection.
- Additional geographical metadata required by gameplay.
- Unit testing of game rules and state transitions.
- API testing of the core gameplay lifecycle.

### v0.7.0 — Adaptive Learning & AI Integration

Status: Planned

- Player performance telemetry.
- Accuracy and response-time analysis.
- Identification of weak categories and countries.
- Initial adaptive learning and difficulty mechanisms.
- Initial AI-assisted question generation and refresh workflows.
- Question quality validation and review.
- Preserve deterministic gameplay and grading.
- Ensure the core game remains playable without AI services.

The exact scope of this milestone will be finalized after the Game Engine is implemented.

## Remaining Pre-MVP Objectives

Targeting subsequent v0.8.x and v0.9.x milestones, subject to refinement:

- Complete the solo gameplay experience.
- Implement the spinner and interactive map UI.
- Implement streak bonuses and special tiles.
- Implement Quick Match and World Tour game lengths.
- Implement local pass-and-play multiplayer.
- Complete frontend and backend integration.
- Improve UI/UX, accessibility, and responsiveness.
- Perform regression testing, performance improvements, and stabilization.

Private multiplayer rooms may be introduced before or after MVP depending on implementation progress and scope.

## v1.0.0 — MVP Completion

The MVP is considered complete when:

- Solo gameplay is fully playable from start to finish.
- Local pass-and-play multiplayer is functional.
- The core gameplay loop works end-to-end.
- The frontend and backend are fully integrated.
- Core game rules are adequately tested.
- The application is stable and ready for real users.

The game must remain fully playable without AI services.

## Post-MVP — AI & Competitive Systems

- Private multiplayer rooms, if not delivered before MVP.
- Advanced adaptive difficulty and personalized learning.
- AI bot opponents calibrated to player skill.
- Advanced AI question generation and review workflows.
- Skill rating systems.
- Online matchmaking, starting with 1v1.
- Competitive gameplay and ranking systems.

## Deferred / Open Discussion

- 2v2 or larger online multiplayer formats.
- Additional special tiles beyond Spin Again and Double Reward.
- Multiple randomized board templates.
- Migration to managed Redis or dedicated WebSocket infrastructure.
- Higher-tier LLM usage as infrastructure requirements evolve.

## How This Roadmap Is Used

- Each milestone corresponds to an annotated Git tag and a GitHub Release.
- Release notes document completed features, architectural decisions, known limitations, and the next milestone.
- Milestone scope should be finalized before implementation begins.
- Changes to the roadmap and significant architectural decisions should be recorded in `DECISIONS.md`.
- Deferred work must remain visible rather than being silently omitted.
