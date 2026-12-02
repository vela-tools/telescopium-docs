---
title: Results and entity details
sidebar_position: 3
description: "The results grid, its pages, columns, filters and system attributes, and the details panel with every attribute type and the raw JSON-LD"
keywords: ["entity grid", "NGSI-LD entities", "paging", "sysAttrs", "multi-instance attribute", "JSON-LD", "concise", "simplified"]
---

# Results and entity details

The right of the window shows the result of the last query: a grid of the matching entities, and under it the details of the entity selected in the grid.

## The grid

Each row is one entity, in the order the broker returns them. The grid starts with two columns, `id` and `type`, with each type in its own colour.

**Pages.** The grid asks the broker for 10 entities at a time, and for the number of entities that match. The counter under the grid shows which rows are on the page and how many match in total, and the pager moves between pages. Each page is a request of its own, so the broker never sends more than one page at a time. A page Telescopium has already read is reused for up to five minutes, so a change on the broker can take that long to show; reloading the page reads everything again.

**Columns.** **Columns** opens the list of columns you can add. It lists the attributes of the entities on the current page, grouped by type.

**Values.** Every attribute type has a readable value in its cell:

| Attribute type | Shown as |
| --- | --- |
| Property | Its value, followed by its unit code, such as `52 GQ`. An object or a list is shown as JSON |
| GeoProperty | The geometry type and its coordinates, such as `Point [14.51,46.05]` |
| Relationship | The id of the target entity |
| ListRelationship | The ids of the target entities, separated by commas |
| LanguageProperty | Every language with its text, such as `en: River · sl: Reka` |
| VocabProperty, ListProperty | The value or the list of values |
| JsonProperty | The JSON value |

An attribute with several instances, told apart by their `datasetId`, shows its default instance followed by the number of other instances, such as `21.5 CEL (+2)`. The details panel lists every instance.

**Filters.** **Filters** adds a filter box above each column. A filter only narrows the rows of the current page; it does not change the query. To filter across every match, add a condition in the [query builder](query-builder.md).

**Sorting.** Choosing a column header sorts the rows of the current page.

**System attrs.** **System attrs** asks the broker for `createdAt` and `modifiedAt`, on the entities and on every attribute. On the grid they become two more columns you can add; in the details panel, two more columns of the attribute table.

If the broker answers the query with an error, the error is shown above the grid, for example "The broker answered 400: …".

## Entity details

Selecting a row loads that entity from the broker again, with `GET /entities/{id}`, and shows it in the panel under the grid. The header of the panel shows its type and id.

### Properties

The **Properties** tab lists the attributes of the entity, with their type, each in its own colour, and their value, written as in the grid. Further columns appear when an attribute has them: the unit, the `datasetId`, `observedAt`, and with system attributes on, `createdAt` and `modifiedAt`.

An attribute with sub-attributes, such as a `temperature` with a `method`, can be expanded to show them, and sub-attributes of sub-attributes below those. An attribute with several instances reads "3 instances" and expands to one row per instance, with its `datasetId`, or `default` for the instance without one.

If the query has a `lang` parameter, set in the [text mode](query-builder.md#text-mode), the details are loaded with it too, so a LanguageProperty shows the text in that language.

### Raw JSON-LD

The **Raw JSON-LD** tab shows the entity as the broker returned it, with its `@context`. You can switch it between the three representations NGSI-LD defines:

| Representation | What it is |
| --- | --- |
| Normalized | Every attribute as an object with its type, value and metadata. The grid and the Properties tab always use this one |
| Concise | Without the attribute types, and with a plain value wherever an attribute has nothing else |
| Simplified | Only the values, also known as key-values |

Each switch is a new request to the broker, with `format=concise` or `format=simplified`. If the broker can't give the entity in that representation, its error is shown instead. Scorpio, for one, fails to give an entity with a multi-instance attribute in the concise representation.
