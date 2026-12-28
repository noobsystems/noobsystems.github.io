# Getting Started

Follow these steps to create your own mission resource using the **Missions Framework**.

## 1. Folder Structure

Create a new resource alongside `missions` with the following layout:

```text
resources/
├── missions/
└── your-script/
    ├── client/
    ├── server/
    ├── shared.lua
    └── fxmanifest.lua
```

## 2. Configure `fxmanifest.lua`

Declare `missions` as a dependency and load `@ox_lib/init.lua`, `@missions/init.lua`, and your `shared.lua`:

```lua
fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'your name'
version '1.0.0'

dependencies {
    'missions'
}

shared_scripts {
    '@ox_lib/init.lua',
    '@missions/init.lua',
    'shared.lua'
}

files {
    '**.lua'
}
```

## 3. Register Your Mission & Tasks

1. Register a [Mission](/missions/mission) in `shared.lua`.
2. Create custom [Tasks](/missions/task) and attach them as sub-tasks to the mission (or to a composite higher-level task).
3. Attach optional [Equipment](/missions/equipment) and [Rewards](/missions/reward) to the mission or individual tasks.
