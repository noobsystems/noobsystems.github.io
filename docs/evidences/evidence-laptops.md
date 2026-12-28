# Evidence Laptops

::: warning Mouse Input Requirement
Make sure your **Mouse Input Method** is set to **Raw Input** (default) in GTA V's **Keyboard/Mouse** settings, otherwise you will not be able to interact with the laptop interface.
:::

By using the `evidence_laptop` item, players can place an Evidence Laptop on a table and target it to flip it open and log in. Placed laptops persist in position across server restarts until picked up again.

## Permissions

Only players with the configured job and minimum grade in `config.lua` can place, pick up, or access Evidence Laptops:

```lua
config.permissions = {
    pickup = {
        police = 3, -- Only police grade >= 3 or
        fib = 0     -- fib players can pick up laptops
    },

    place = {
        police = 0,
        fib = 0
    },

    access = { -- Allowed jobs and minimum grades to log into the laptop
        police = 0,
        fib = 0
    }
}
```

Authorized players are logged into their account automatically — no manual account creation or password management is needed.

## Static Laptops

Static laptops spawn automatically when the script starts and cannot be picked up by players. Configure their locations in `config.lua`:

```lua
-- Static laptops are placed automatically and cannot be picked up
config.staticLaptops = {
    vector4(452.9259, -976.1323, 30.1233, 85.1786), -- Example location
}
```
