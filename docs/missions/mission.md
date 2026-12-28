# Mission

A **Mission** is the top-level job, heist, or scenario a player (or team) starts. It groups one or more [Tasks](/missions/task) into a structured activity with optional NPC start/stop interaction, [Equipment](/missions/equipment), and [Rewards](/missions/reward). A mission completes once all of its sub-tasks are completed.

## Constructing a Mission

Missions must be declared inside `shared.lua` so the API has access to them on both client and server:

```lua
local Mission <const> = missions.require("Mission")

Mission:new(data)
    :withEquipment(equipment)
    :withRewards(rewards)
```

### Parameters

- `data`: `table`
  - `name`: `string` — Display name of the mission
  - `tasks`: [`Task[]`](/missions/task) — List of sub-tasks players must complete
  - `icon?`: `string` — Optional [Font Awesome](https://fontawesome.com/search) icon name
  - `description?`: `string` — Optional mission description
  - `npc?`: `Npc` — Adds start/end options to the given NPC instance. Sharing one NPC across multiple missions groups them together. While a mission is active, other NPCs disappear and the active mission's NPC offers an option to end the mission.
- `equipment?`: [`Equipment[]`](/missions/equipment)
- `rewards?`: [`Reward[]`](/missions/reward)

**Returns**: Instance of `Mission` (extends `CompositeTask`, `Task`).

## Manually Starting & Canceling Missions

If you prefer not to use a built-in NPC, store the mission in a global variable in `shared.lua` and call `start()` or `cancel()` from a client-side script:

```lua
-- shared.lua
MyMission = Mission:new(data)

-- client.lua
MyMission:start()
MyMission:cancel()
```
