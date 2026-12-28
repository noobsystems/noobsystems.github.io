# Task

Tasks are the individual building blocks inside a [Mission](/missions/mission). They are divided into two categories:

## Higher-Level Tasks

Higher-level tasks orchestrate how sub-tasks are executed:

- **`CompositeTask`** — Runs a sequence of sub-tasks in order.
- **`TaskRepeater`** — Repeats a sub-task a configured number of times.
- **`TaskDispatcher`** — Selects and dispatches tasks dynamically.
- **`ParallelTaskStarter`** — Runs multiple sub-tasks concurrently.

See the full [Higher-level task reference](https://github.com/noobsystems/missions/wiki/Higher%E2%80%90level-task) on GitHub for detailed examples.

## Concrete Tasks

Concrete tasks implement actual gameplay logic split cleanly into:

- **Client definition** — Handles client-side targets, blips, animations, and player interactions ([Client definition](https://github.com/noobsystems/missions/wiki/Client-definition)).
- **Server definition** — Handles authoritative state, [Session](/missions/session) data, hooks, and reward modifications ([Server definition](https://github.com/noobsystems/missions/wiki/Server-definition)).
