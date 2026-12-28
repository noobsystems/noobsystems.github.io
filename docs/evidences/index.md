# Evidences

**Evidences** is an advanced open-source FiveM script adding forensics like blood, fingerprints, bullets, casings, magazines, and gunshot residues to your server.

This item-based script provides law enforcement authorities with all the information they need to reconstruct the sequence of events of a crime, identify perpetrators, and prove their guilt later on. Criminals who act without caution leave fingerprints and DNA traces at the crime scene that can be secured and matched against database records using the **Evidence Laptop**. The laptop also includes apps for managing citizen records, firearms registries, and wiretapping phone calls, radio channels, and spy microphones.

::: tip Official Repository
- Source & Releases: [noobsystems/evidences](https://github.com/noobsystems/evidences)
- Support & Ideas: [GitHub Discussions](https://github.com/noobsystems/evidences/discussions) · [Discord Server](https://discord.gg/nyeWDqTFrB)
:::

## Prerequisites

Make sure the following dependencies are installed and started **before** `evidences`:

- [ox_lib](https://github.com/overextended/ox_lib)
- [oxmysql](https://github.com/overextended/oxmysql)
- [ox_inventory](https://github.com/overextended/ox_inventory)
- [ox_target](https://github.com/overextended/ox_target) *(we recommend our [ox_target fork](https://github.com/noobsystems/ox_target) for improved vehicle door targeting)*
- One supported framework: **ESX Legacy**, **ND Framework**, **ox_core**, **Qbox (`qbx_core`)**, **QBCore**, or a custom implementation.

::: info Localization
`evidences` uses the [locale module of ox_lib](https://overextended.dev/docs/ox_lib/Locale/Shared). Change the language via the `setr ox:locale` convar or edit files inside `evidences/locales/`.
:::

## Installation

1. **Ensure all dependencies** listed above are up to date and started before `evidences`.
2. **Add required items** to `ox_inventory/data/items.lua` using the pre-translated setup files in `.github/setup/` (available in `en`, `de`, `es`, `cs`, `tr`, `fr`, `ja`) in the [evidences repository](https://github.com/noobsystems/evidences/tree/main/.github/setup).
3. **Configure `evidence_box` as a container** (only required if your `ox_inventory` version is `< 2.44.4`) in `ox_inventory/modules/items/containers.lua`:

```lua
setContainerProperties('evidence_box', {
    slots = 20,
    maxWeight = 5000
})
```

4. **Upload item images**: Download [`item_images.zip`](https://github.com/noobsystems/evidences/releases/latest/download/item_images.zip) and place the images into `ox_inventory/web/images/`.
5. **Install the resource**: Download the latest [`evidences.zip`](https://github.com/noobsystems/evidences/releases/latest/download/evidences.zip), extract it into your server's `resources` folder, and `ensure evidences` in your `server.cfg`.

::: warning Troubleshooting
If the script isn't working, check your server's live console for related errors. They will tell you if dependencies are missing or if setup steps are incomplete.
:::

## What's Covered Here

- [Fingerprints](/evidences/fingerprints) — Leaving, removing, collecting, and analyzing fingerprints
- [DNA (Blood & Saliva)](/evidences/dna) — Blood on ground, vehicles, melee weapons, and saliva samples
- [Evidence Laptops](/evidences/evidence-laptops) — Placement, permissions, and static laptops
- [Evidence Boxes](/evidences/evidence-boxes) — Storing and labeling collected evidence
