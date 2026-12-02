---
title: Saved queries
sidebar_position: 4
description: "Saving, loading, running, updating and deleting queries, and how they are stored on the broker as TelescopiumQuery entities"
keywords: ["saved queries", "TelescopiumQuery", "NGSI-LD entity"]
---

# Saved queries

A query you build or type can be saved under a name, and run again later. Saved queries are stored on the broker, so everyone who opens Telescopium against the same broker, and the same tenant, sees the same list.

## Saving a query

Build or type the query, choose **Save** under the query, give it a name and choose **Save Query**. The query is saved as it is in the builder or the text mode; it doesn't have to be run first. It appears under **Saved queries**, at the bottom of the panel, with a summary of its types, its `q` and its geo region.

## Loading and running

Choosing a saved query loads it into the builder, or into the text mode if the builder can't show it, without running it. The run button next to it loads it and runs it at once.

While a saved query is loaded, it is highlighted in the list, and **Save** updates it with what is in the builder now, under the same name. To keep the loaded query and save the changed one beside it, choose **New query** first, which clears the builder.

## Deleting

The delete button next to a saved query removes it from the broker, for everyone, at once and without asking. There is no undo.

## How they are stored

Each saved query is an NGSI-LD entity of type `TelescopiumQuery`, with an id such as `urn:ngsi-ld:TelescopiumQuery:6f1c…`, and two Properties:

| Attribute | Value |
| --- | --- |
| `name` | The name you gave it |
| `entityQuery` | The query, as JSON text |

```json
{
  "id": "urn:ngsi-ld:TelescopiumQuery:6f1c2a7e-0d6b-4c1e-9a52-0f3c8e1b7d44",
  "type": "TelescopiumQuery",
  "name": { "type": "Property", "value": "PM10 over 50" },
  "entityQuery": {
    "type": "Property",
    "value": "{\"types\":[{\"type\":\"AirQualityObserved\"}],\"q\":\"pm10>50\"}"
  }
}
```

The list is ordered by the time each query was created, which Telescopium reads from the broker's `createdAt`.

Because they are ordinary entities, saved queries also show up as the type `TelescopiumQuery` in the entity types, and in any other tool that reads the broker. Saving, updating and deleting them needs permission to create, change and delete entities of that type, as [Deployment](../deployment.md#what-the-broker-needs) notes. A `TelescopiumQuery` entity whose `entityQuery` can't be read is loaded as an empty query rather than left out.

Telescopium reads at most 2,000 saved queries from a broker.
