# Equipment

Equipment is granted to all players in the current [Session](/missions/session) (or only its leader) when a [Task](/missions/task), `CompositeTask`, or [Mission](/missions/mission) starts, and is automatically removed when it ends.

::: info Missing Equipment Penalty
If an equipment item is **not** marked `consumable` and cannot be removed when the task ends, affected players will not receive a [Reward](/missions/reward) for that task.
:::

Attach equipment when constructing a task or mission (specify at most one element per equipment type):

```lua
local Mission <const> = missions.require("Mission")
local YourTask <const> = require(lib.context .. "/YourTask")

Mission:new({
    tasks = {
        YourTask:new():withEquipment(equipment1, equipment2)
    }
}):withEquipment(equipment3)
```

## Item

```lua
local Item <const> = missions.require("equipment/Item")
Item:new(data)
```

- `data`: `table`
  - `itemName`: `string`
  - `amount`: `number`
  - `consumable?`: `boolean` (default: `false`)
  - `leaderOnly?`: `boolean` (default: `false`)

## Items

Grant multiple items at once by passing an array of [Item](#item) equipment definitions:

```lua
local Items <const> = missions.require("equipment/Items")

Items:new({
    Item:new({
        itemName = "pizza_box",
        amount = 2,
        consumable = true,
        leaderOnly = true
    })
})
```

## Vehicle

Spawns a vehicle and teleports the session leader into the driver's seat. Nearby vehicles temporarily lose collision to prevent spawn blocking.

```lua
local Vehicle <const> = missions.require("equipment/Vehicle")
Vehicle:new(data)
```

- `data`: `table`
  - `model`: `string` — [FiveM vehicle model](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/)
  - `vehicleType`: `string` — One of `automobile`, `bike`, `boat`, `heli`, `plane`, `submarine`, `trailer`, or `train`
  - `coords`: `vec4` — Spawn coordinates and heading
