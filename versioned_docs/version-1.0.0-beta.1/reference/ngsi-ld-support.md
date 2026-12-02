---
title: NGSI-LD support
sidebar_position: 1
description: "Which NGSI-LD query parameters, attribute types, representations and operations Telescopium supports, checked against Scorpio"
keywords: ["NGSI-LD", "ETSI GS CIM 009", "Query Entities", "q", "geoQ", "pick", "omit", "attribute types", "Scorpio"]
---

# NGSI-LD support

This page lists what Telescopium does with the parts of NGSI-LD that read context data, as ETSI GS CIM 009 v1.9.1 defines them. The clause numbers refer to that version. Every entry has been checked against Scorpio; where Scorpio gets it wrong, [broker compatibility](broker-compatibility.md) says how.

| Status | Meaning |
| --- | --- |
| Builder | Set in the query builder, and in the text mode |
| Text mode | Typed in the [text mode](../guides/query-builder.md#text-mode), checked by Telescopium, then sent |
| Passed through | Typed in the text mode and sent to the broker as typed, without checks |
| Supported | Used and shown by Telescopium, with nothing to set |
| Not supported | Not used. Typing it may still send it, but Telescopium doesn't show its result |
| Planned | On the [roadmap](../roadmap.md) |

## Query Entities (clause 5.7.2)

Every query is sent as `GET /entities`, with the parameters URL-encoded.

| Parameter | Status | Notes |
| --- | --- | --- |
| `type` (clause 4.17) | Builder | Several types are combined with OR. An expression with AND groups, such as `(A;B)`, is passed through. A type given as a full URI is kept as a URI. With no type and nothing else that selects entities, Telescopium sends every type the broker lists |
| `id` | Builder | **Ids** in the Entities part |
| `idPattern` | Builder | **Pattern** in the Entities part |
| `q` (clause 4.9) | Builder | The builder writes conditions with `>`, `>=`, `<`, `<=`, `==`, `!=`, `~=` and existence, combined with AND, and offers only the operators that fit the attribute kind. The text mode accepts the whole query language: OR, groups, value lists, ranges, sub-properties `a.b`, keys inside a value `a[b]`, and the `observedAt` of an attribute |
| `scopeQ` (clause 4.19) | Text mode | |
| `georel`, `geometry`, `coordinates` (clause 4.10) | Builder | The builder sets a circle, `near;maxDistance` around a `Point`. The text mode accepts `near;maxDistance`, `near;minDistance`, `within`, `contains`, `intersects`, `equals`, `disjoint` and `overlaps`, with every geometry except `GeometryCollection` |
| `geoproperty` | Text mode | Default `location` |
| `pick`, `omit` (clause 4.21) | Builder | **Show only** and **Hide** in the Attributes part. `id` and `type` are always added to `pick` |
| `attrs` | Passed through | Deprecated in favour of `pick` |
| `lang` (clause 4.15) | Text mode | Also used for the entity details |
| `limit`, `offset` (clause 4.12) | Supported | The grid pages by itself, 10 entities at a time. Values typed in the text mode are replaced |
| `count` (clause 4.13) | Supported | Always requested. The `NGSILD-Results-Count` header gives the number of matches under the grid |
| `orderBy`, `orderFrom`, `collation` (clause 4.23) | Passed through | Ordering by columns is planned |
| `datasetId` (clause 4.5.5) | Passed through | |
| `expandValues`, `jsonKeys` | Passed through | |
| `join`, `joinLevel`, `containedBy` (clause 4.5.23) | Passed through | Not checked against Scorpio |
| `options=sysAttrs` | Supported | **System attrs** above the grid |
| `format`, `options=keyValues`, `concise` (clause 4.5) | Not supported | Refused in the text mode: the grid reads the normalized representation only. The entity details show all three |
| `local`, `csf` | Passed through | Context source registrations are not used |

The query is always sent with `GET`. `POST /entityOperations/query` is not used.

## Retrieve Entity (clause 5.7.1)

The entity details load the selected entity with `GET /entities/{id}`.

| Parameter | Status | Notes |
| --- | --- | --- |
| `options=sysAttrs` | Supported | Follows **System attrs** |
| `lang` | Supported | Taken from the query |
| `format` | Supported | `normalized`, `concise` or `simplified` on the **Raw JSON-LD** tab |
| `pick`, `omit`, `datasetId` | Not supported | The details always show the whole entity |

## Attribute types (clause 4.5)

Every attribute type NGSI-LD defines is read and shown, in the grid, in the details, and in the raw JSON-LD.

| Type | Value read from | Conditions in the builder |
| --- | --- | --- |
| Property | `value`, with `unitCode` | All operators |
| GeoProperty | `value` (GeoJSON) | `exists` |
| Relationship | `object` | `==`, `!=`, `~=`, `exists` |
| LanguageProperty | `languageMap` | `==`, `!=`, `~=`, `exists` |
| VocabProperty | `vocab` | `==`, `!=`, `~=`, `exists` |
| ListProperty | `valueList` | All operators |
| ListRelationship | `objectList` | `==`, `!=`, `~=`, `exists` |
| JsonProperty | `json` | Text mode only |

| Feature | Status | Notes |
| --- | --- | --- |
| Sub-attributes | Supported | Child rows in the details, at any depth |
| Multi-instance attributes (`datasetId`) | Supported | The default instance and a count in the grid; every instance in the details |
| `observedAt`, `createdAt`, `modifiedAt` | Supported | Columns in the details, when present |
| Entity `scope` | Supported | A column like any other attribute |

## Discovery (clauses 5.7.5 to 5.7.10)

| Request | Status | Notes |
| --- | --- | --- |
| `GET /types?details=true` | Supported | The entity types list. Falls back to `GET /types` and one `GET /types/{type}` per type on a broker that can't give details |
| `GET /types/{type}` | Supported | Read when a type is selected, for the kind of each attribute |
| `GET /jsonldContexts` | Supported | Suggestions for the context URL of the selected broker |
| `GET /info/sourceIdentity` | Supported | The broker overview |
| `GET /attributes` | Not supported | |
| `GET /info/conformance` | Not supported | |

## Brokers and tenants

| Feature | Status | Notes |
| --- | --- | --- |
| `@context` per broker | Supported | Sent as a `Link` header, unless it is the core context |
| `NGSILD-Tenant` | Supported | One tenant per broker entry |
| `Accept` | Supported | `application/json` |

## Other operations

| Operation | Status | Notes |
| --- | --- | --- |
| Create, update and delete entities | Supported for saved queries only | `TelescopiumQuery` entities, as [Saved queries](../guides/saved-queries.md#how-they-are-stored) describes. Telescopium changes no other entity |
| Temporal API (clauses 5.7.3, 5.7.4) | Planned | A time slider with a day in the past or the future |
| Subscriptions | Not supported | [Aquila](https://vela-tools.github.io/aquila/) manages them |
| Context source registrations | Not supported | |
| Snapshots, batch operations | Not supported | |
