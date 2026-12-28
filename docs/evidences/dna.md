# DNA (Blood & Saliva)

## Leaving Blood

### Blood on Ground

A player's blood is left on the ground whenever they lose more than **5 HP**.

By targeting the blood on the ground, players can clean it using `hydrogen_peroxide`. Permitted players (as configured in `config.lua`) can collect it with a `forensic_kit`, receiving a `collected_blood` item for later analysis:

```lua
config.permissions = {
    collect = { -- Allowed jobs and their minimum grades required to collect evidence
        police = 0,
        fib = 0
    }
}
```

### Blood Inside Vehicles

If a damaged player is inside a vehicle, blood is left on their current **seat in that vehicle**.

While sitting on that seat, players can remove the blood with `hydrogen_peroxide`, or permitted players can collect it using a `forensic_kit` to receive a `collected_blood` item.

### Blood on Melee Weapons

A player's blood is left on every **weapon item** used to attack them in melee.

Using `hydrogen_peroxide` while the weapon is equipped removes the blood from its surface. Police do not need to collect blood from weapons separately — seizing the weapon is enough to analyze the blood on it.

## Analyzing Blood and Saliva

1. Place an [Evidence Laptop](/evidences/evidence-laptops) (`evidence_laptop`).
2. Open the **DNA Analysis App**.
3. Carry an item containing DNA (`collected_blood`, a bloodied weapon, or `collected_saliva`).
4. All matching items in your inventory and inside [Evidence Boxes](/evidences/evidence-boxes) appear on the left side of the app. Select an item to review crime scene metadata, attach notes, and run the DNA analysis against registered citizens.

## Taking and Linking Saliva from a Player

To collect a player's DNA (for database registration or identification), target the person while carrying a `forensic_kit`. The targeted player can accept or decline, unless they are cuffed or dead — in which case DNA can be taken without consent.

::: info Framework Checks
The checks for whether a player is dead or cuffed depend on your framework or police script. Adjust both checks in `config.lua` if needed.
:::

Once collected, you receive a DNA sample item that can be analyzed in the DNA App or linked to a citizen record in the Citizen App.
