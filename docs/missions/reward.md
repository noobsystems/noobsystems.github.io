# Reward

Rewards are granted to all players in the current [Session](/missions/session) when a [Task](/missions/task), `CompositeTask`, or [Mission](/missions/mission) completes. Reward amounts can also be adjusted dynamically via [`Session:modifyReward`](/missions/session#modifying-rewards-dynamically).

Attach rewards when constructing a task or mission (specify at most one element per reward type):

```lua
local Mission <const> = missions.require("Mission")
local YourTask <const> = require(lib.context .. "/YourTask")

Mission:new({
    tasks = {
        YourTask:new():withReward(reward1, reward2)
    }
}):withReward(reward3)
```

## Item

```lua
local Item <const> = missions.require("rewards/Item")
Item:new(data)
```

- `data`: `table`
  - `itemName`: `string`
  - `amount`: `number`

## Items

Grant multiple reward items at once using an array of [Item](#item) rewards:

```lua
local Items <const> = missions.require("rewards/Items")

Items:new({
    Item:new({
        itemName = "pizza_box",
        amount = 2
    })
})
```

## Cash

```lua
local Cash <const> = missions.require("rewards/Cash")
Cash:new(amount)
```

- `amount`: `number` — Cash payout amount
