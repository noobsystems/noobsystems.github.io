# Fingerprints

## Leaving Fingerprints

By default, players do **not** leave fingerprints when wearing gloves. If you use custom clothing on your server, add the drawable IDs of bare hands (without gloves) to the `exceptions` list in `config.lua`:

```lua
config.isPedWearingGloves = function()
    local handsVariation = GetPedDrawableVariation(cache.ped, 3)
    local exceptions = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 112, 113, 114, 184, 196, 198}

    return not lib.table.contains(exceptions, handsVariation)
end
```

::: warning Important
Fingerprints are **only** created if `config.isPedWearingGloves()` returns `false`. You can add further custom conditions to prevent players from leaving fingerprints.
:::

### Fingerprints on Vehicles

Players leave fingerprints on:

- **Vehicle doors** when interacting with them (entering or leaving)
- The whole **vehicle** if it has no doors (e.g., boats and bikes)

By targeting the door or vehicle, players can remove fingerprints if they have `hydrogen_peroxide` in their inventory. Permitted players (as defined in `config.lua`) can collect fingerprints with a `forensic_kit`, receiving a `collected_fingerprint` item for analysis:

```lua
config.permissions = {
    collect = { -- Allowed jobs and their minimum grades required to collect evidence
        police = 0,
        fib = 0
    }
}
```

### Fingerprints on Weapons

Players leave fingerprints on **weapon items** when equipping them.

Using `hydrogen_peroxide` while the weapon is equipped removes the fingerprint from its surface. Police do not need to collect fingerprints from weapons separately — seizing the weapon itself is sufficient to analyze the fingerprint on it.

## Analyzing Fingerprints

1. Place an [Evidence Laptop](/evidences/evidence-laptops) (`evidence_laptop`).
2. Open the **Fingerprint Analysis App**.
3. Carry an item that holds a fingerprint (`collected_fingerprint` or a weapon with a fingerprint on it).
4. On the left side of the app, all matching items in your inventory and inside [Evidence Boxes](/evidences/evidence-boxes) are listed. Select an item to inspect crime scene details, add notes, and run the analysis to match it against registered citizens.

## Taking and Linking Fingerprints to a Player

To collect a player's fingerprints — either to register them in the system or to identify someone — target the person while carrying a `forensic_kit`. The targeted player receives a prompt to accept or decline. If the player is cuffed or dead, fingerprints can be taken without consent.

::: info Framework Checks
The checks for whether a player is dead or cuffed depend on your framework or police script. You can customize both checks in `config.lua` to use your own exports.
:::

Once collected, you receive a `collected_fingerprint` item which can be analyzed in the Fingerprint App or linked to a person in the Citizen App.
