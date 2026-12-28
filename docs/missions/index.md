# Missions Framework

**Missions** is an open-source FiveM Lua framework for creating arbitrary jobs and missions. It provides a modular system for configuring custom NPCs, tasks, equipment, and rewards — with full multiplayer support so multiple players can complete missions together in a shared session.

::: tip Official Repository
- Source & Releases: [noobsystems/missions](https://github.com/noobsystems/missions)
- Support & Ideas: [GitHub Discussions](https://github.com/noobsystems/missions/discussions) · [Discord Server](https://discord.gg/nyeWDqTFrB)
:::

## Prerequisites

Make sure the following dependencies are installed and started **before** `missions`:

- [ox_lib](https://github.com/overextended/ox_lib)
- [ox_inventory](https://github.com/overextended/ox_inventory)
- [ox_target](https://github.com/overextended/ox_target)

## Installation

1. Ensure `ox_lib`, `ox_inventory`, and `ox_target` are up to date and started before `missions`.
2. Download the latest [`missions.zip`](https://github.com/noobsystems/missions/releases/latest/download/missions.zip), extract it into your server's `resources` folder, and `ensure missions` in your `server.cfg`.
3. Follow the [Getting Started](/missions/getting-started) guide to create your first mission resource.

::: warning Troubleshooting
If something doesn't work as expected, check your server's live console for missing dependencies or configuration errors.
:::

## Core Building Blocks

- [Getting Started](/missions/getting-started) — Folder structure and `fxmanifest.lua` setup
- [Mission](/missions/mission) — Defining top-level missions and starting/canceling them
- [Task](/missions/task) — Higher-level orchestration vs. concrete client/server tasks
- [Session](/missions/session) — Multiplayer teammates, session data, hooks, and reward modifiers
- [Equipment](/missions/equipment) — Granting temporary items and vehicles during tasks
- [Reward](/missions/reward) — Paying out items and cash upon task completion
