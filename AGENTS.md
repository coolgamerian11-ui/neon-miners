# Game visuals

- Share native-grid sprite frames across hardware and scenery, and use CSS frame timing for effects so animations stay crisp without React updates per frame.
- Generate expanded facility scenery from stable facility IDs in browser-safe FacilityScenery.tsx, so new facilities never fall back to the garage.
- Keep placement, thermal damage, and mining calculations in browser-safe pure rules shared by gameplay and tests; explicit GPU shelf/slot coordinates prevent heat and gear from shifting when hardware is removed.
- Render GPU and ASIC shelves in separate room columns without renumbering shelf indices, so equipment assignments and slot actions remain stable.
- Dispatch ASIC models through the shared hardware sprite renderer to PixelAsic, so shops, inventory, and racks use the same reference-inspired native-grid enclosure.
# Gameplay systems
- Rig-part and random-event rules live in pure src/game/rigs.ts and events.ts with bun tests (`bun test src/game`), so balance stays testable outside React.

- Generate expanded hardware catalogs in browser-safe expansion.ts with stable IDs and append rig tiers without renumbering existing tiers, so saved equipment remains compatible.
