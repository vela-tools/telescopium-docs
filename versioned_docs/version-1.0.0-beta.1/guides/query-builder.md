---
title: Query builder
sidebar_position: 2
description: "Every part of the query builder: entity types, conditions and the operators each attribute kind allows, entities, attributes, the geo region, and the text mode"
keywords: ["query builder", "NGSI-LD query", "q", "geoQ", "idPattern", "pick", "omit", "text mode"]
---

# Query builder

The panel on the left builds an NGSI-LD Query Entities request from a form. Each part adds to the query, and **Run** sends it to the broker. The broker does the filtering; Telescopium shows what it returns in the [results grid](results.md).

The parts are combined with AND: an entity has to be of one of the selected types, match every condition, have one of the given ids, and lie inside the geo region.

## Entity types

The list of every entity type on the broker, with the number of entities of each type when the broker reports it. Type the beginning of a name in the search box to narrow the list, and use the box next to the total to select or clear every type.

Select one or more types. Several types are combined with OR: the query returns the entities of any of them. With no type selected, and no other part that selects entities, Telescopium asks for every type the broker lists.

## Query

The conditions an entity has to meet. Each row is an attribute, an operator and a value:

| Operator | Matches when the attribute |
| --- | --- |
| `>`, `>=`, `<`, `<=` | Is greater or less than the value |
| `==`, `!=` | Is equal or not equal to the value |
| `~=` | Matches the value as a regular expression |
| `exists` | Is present, whatever its value |

The rows are combined with AND. **Add Condition** adds a row, and **New query** clears the whole builder. Under the rows, the builder shows the query it will send, as the text mode writes it.

The attribute list holds the attributes of the selected types. When you pick a type, Telescopium asks the broker for the kind of each of its attributes, shows the kind next to the name, and offers only the operators that fit it:

| Attribute kind | Operators |
| --- | --- |
| Property, ListProperty | All |
| Relationship, ListRelationship | `==`, `!=`, `~=`, `exists`, compared with the target entity id |
| LanguageProperty | `==`, `!=`, `~=`, `exists`, compared with the text in any language |
| VocabProperty | `==`, `!=`, `~=`, `exists` |
| GeoProperty | `exists` |
| JsonProperty | Not offered |

An operator that doesn't fit the attribute, for example in a saved query from an older version, is marked red, with the reason in its tooltip.

The value is written into the query as you type it. Put text in double quotes, `category=="school"`, and leave numbers, `pm10>50`, and dates, `observedAt>2026-11-01T00:00:00Z`, without. A query the broker can't read is answered with an error under the buttons, "The broker answered 400: …".

For anything the rows can't express, such as OR with `|`, brackets, a sub-property such as `temperature.unitCode`, or a key inside a JSON value such as `config[threshold]`, switch to the text mode.

## Entities

Narrows the query to given entities, either by **Ids**, a list separated by commas or spaces, or by a **Pattern**, a regular expression the entity id has to match, such as `urn:ngsi-ld:Building:.*`.

## Attributes

Chooses which attributes the broker returns. **Show only** returns just the attributes you list, plus the id and type of each entity. **Hide** returns everything except them. Empty returns every attribute.

This changes what the broker sends, not which entities match. To match only entities that have an attribute, add a condition with `exists`.

## Geo region

Limits the query to a circle: the entities whose `location` lies within the radius of the centre. Check **Enabled**, then **Edit**, and either pick a preset location or type a latitude, longitude and radius in kilometres on the **Coordinates** tab and choose **Apply**. The circle is sent as `georel=near;maxDistance==<metres>` around a `Point`.

The presets are the districts of Ljubljana, where the demo data lies. **Save as preset**, on the Coordinates tab, adds the circle you typed to the list until the page is reloaded.

Other shapes and relations, such as a polygon with `within`, can be typed in the text mode.

## Text mode

**Text** shows the query as the query string of a Query Entities request, without the `?`:

```
type=Building&q=(category=="school"|district=="Center")&pick=name,floorsAboveGround
```

Switching from the builder to the text mode copies the builder's query into the text. You can then type any Query Entities parameter NGSI-LD defines. Telescopium reads and checks these:

| Parameter | Checked |
| --- | --- |
| `type` | A list separated by `,` or `\|` selects those types. A type expression with `;` or brackets is sent as typed |
| `id`, `idPattern` | |
| `q`, `scopeQ` | Sent as typed. A `q` with a top-level `\|` is wrapped in brackets first, because of a Scorpio bug, as [broker compatibility](../reference/broker-compatibility.md) explains |
| `georel`, `geometry`, `coordinates` | Every relation, and every geometry except `GeometryCollection`. `coordinates` has to be a JSON array of the shape the geometry needs |
| `geoproperty` | |
| `pick`, `omit` | `id` and `type` are always added to `pick` |
| `lang` | Applies to the grid and to the entity details |
| `limit`, `offset` | Have to be whole numbers. The grid pages on its own and replaces them |
| `format`, `options` | Only the normalized representation: `format=concise`, `options=keyValues` and the like are refused. The [details panel](results.md#raw-json-ld) shows the other representations |

Every other parameter, such as `orderBy`, `datasetId`, `expandValues` or `attrs`, is sent to the broker as you typed it. [NGSI-LD support](../reference/ngsi-ld-support.md) lists them all.

A malformed value is refused before anything is sent, with the reason under the buttons, for example `"coordinates" must be a JSON array, for example [14.5,46.05].` The rest is up to the broker.

Switching back to **Builder** shows the builder as you left it. A [saved query](saved-queries.md) that the builder can't show, because of an OR or a parameter the builder doesn't have, opens in the text mode.
