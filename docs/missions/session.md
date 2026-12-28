# Session

A **Session** represents an active execution of a [Mission](/missions/mission) by a player and any teammates. Every active mission has an associated session, accessible server-side through task hooks.

## Adding Teammates

Execute `missions.addTeamMate` (server-side only) **before** the mission starts:

```lua
missions.addTeamMate(player, teamMate)
```

- `player`: `number` — Player ID of the session leader who starts the mission
- `teamMate`: `number` — Player ID of the teammate to add

## Storing & Retrieving Data

Store task-scoped state in the session and retrieve it later:

```lua
Session:storeData(task, key, value)
local value = Session:getData(task, key)
```

- `task`: `number` — Task ID the data belongs to
- `key`: `any` — Data key
- `value`: `any` — Data value

## Adding Hooks

Attach lifecycle or custom event hooks to a session:

```lua
Session:addHook(task, event, payload)
```

- `task`: `number` — Task ID the hook is associated with
- `event`: `string` — Built-in events (`"start"`, `"complete"`, `"cancel"`, `"end"`) or custom event names
- `payload`: `function(session, ...)` — Callback receiving the `Session` instance and any custom arguments

## Modifying Rewards Dynamically

Adjust the reward amount for a task dynamically (for example, deducting cash if a delivery was late):

```lua
Session:modifyReward(task, reward, itemName?, amount, reason)
```

- `task`: `number` — Task ID whose reward should be modified
- `reward`: `string` — Reward type (`"Cash"`, `"Item"`, or `"Items"`)
- `itemName?`: `string` — Required when modifying an `"Items"` reward
- `amount`: `number` — Relative amount to add or subtract
- `reason?`: `string` — Optional reason displayed to the player
