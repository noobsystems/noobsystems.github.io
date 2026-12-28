# Evidence Boxes

The `evidence_box` item lets officers store collected evidence in a structured, space-saving container. Boxes can be labeled with the corresponding crime scene or case file.

## Integration with Laptop Apps

All evidence-holding items stored inside an `evidence_box` in your inventory are automatically detected and displayed in the **Fingerprint Analysis** and **DNA Analysis** apps on the [Evidence Laptop](/evidences/evidence-laptops) — just like items carried directly in your inventory.

::: info ox_inventory < 2.44.4
If your server runs `ox_inventory` older than `2.44.4`, make sure you register `evidence_box` as a container in `ox_inventory/modules/items/containers.lua`:

```lua
setContainerProperties('evidence_box', {
    slots = 20,
    maxWeight = 5000
})
```
:::
