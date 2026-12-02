---
title: Roadmap
sidebar_position: 6
description: "What comes next for Telescopium: a time slider for the past and the future, a map, live updates, and ordering"
keywords: ["roadmap", "temporal", "time slider", "map", "live updates", "ordering"]
---

# Roadmap

This is the current plan. Its order and scope may change.

## Next

- **Ordering by column.** Sorting a column sends `orderBy` to the broker, so it orders every match and not just the current page. On a broker that ignores descending order, as Scorpio does, the grid says so.
- **A time slider, for the past and the future.** Pick a day, and Telescopium loads the history of the current query's entities for that day from the NGSI-LD temporal API. Moving the slider shows every entity as it was, or will be, at that moment, in the grid, the details and the map. A day in the future shows forecasts and planned values stored with a future `observedAt`. The details panel gets a history chart of the selected entity's numeric attributes.
- **A map.** The entities of the current query on a map, coloured by type as in the grid, with points, lines and polygons. Selecting an entity on the map selects it in the grid. Drawing a circle, polygon or box on the map sets the geo region, and the preset locations become bookmarks on it. The map follows the time slider.
- **Live updates.** A toggle that keeps the results up to date while the window is open, off while a past or future time is picked on the slider.

## Later

- Aggregated history, such as hourly averages, for a week or a month on the time slider.

Logins are not part of this. Anyone who can open Telescopium will still read what the broker allows and change the saved queries.

## Under consideration

- **Writing entities.** Creating and deleting entities, editing attributes, and loading entities from a JSON file. Telescopium stays a read-only browser for now. If writing comes, it will be off by default and turned on per broker, with a confirmation before every change.

## Not planned

- Context source registrations, and the parameters that depend on them.
- Snapshots and other broker administration.
- Writing to the temporal API.
