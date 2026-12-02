---
title: Brokers
sidebar_position: 1
description: "Adding, selecting and removing the NGSI-LD brokers Telescopium reads from, their @context and tenant, and what the connection status means"
keywords: ["broker", "context broker", "NGSI-LD", "@context", "tenant", "NGSILD-Tenant", "connection status"]
---

# Brokers

Telescopium works with one broker at a time. The broker button in the header shows the selected broker and its connection status, and opens the broker dialog. The dialog describes the selected broker, and lists every broker you have added, where you pick another one or add, edit and remove brokers.

## Adding a broker

A broker has four settings:

| Setting | Purpose |
| --- | --- |
| Broker name | How the broker is shown in the header and the list. Each name can be used once |
| Broker URL | The broker's NGSI-LD API, for example `https://broker.example.com/ngsi-ld/v1` |
| Context URL | Optional. The JSON-LD context Telescopium uses for the names of types and attributes on this broker. New brokers start with the NGSI-LD core context |
| Tenant | Optional. The tenant to read from, sent as the `NGSILD-Tenant` header. Empty means the broker's default tenant |

The URL is used by your browser, so it has to be an address your machine can reach, and the broker has to allow Telescopium's origin in its CORS settings. [Deployment](../deployment.md#what-the-broker-needs) has the details.

Set a context URL when the broker's data uses a context of its own, such as a Smart Data Models context, so that types and attributes appear under the short names that context gives them. Telescopium sends it to the broker as a `Link` header with every request, unless it is the core context, which brokers apply anyway. When you edit the selected broker, the field suggests the contexts the broker has stored, from `GET /jsonldContexts`.

Tenants are separate: a broker set to a tenant shows only that tenant's types, entities and saved queries. To read two tenants of the same broker, add the broker twice, under two names. A tenant nothing has been written to yet makes the broker answer `404`, and the connection status shows the error.

## The broker overview

The top of the broker dialog describes the selected broker: its URL, context and tenant, the number of entity types on it, and, when the broker answers `/info/sourceIdentity`, its alias, uptime and the time on the broker.

## Where the list is kept

The list of brokers is stored in your browser. It is not shared with other people using the same Telescopium, and it does not follow you to another browser or machine. The saved queries, on the other hand, live on each broker and are shared, as [Saved queries](saved-queries.md) describes.

While no brokers are saved in the browser, the list holds one broker, the one the container is configured with. [Deployment](../deployment.md#configuration) describes the two environment variables that set it. Once the browser has saved its own list, a later change to the container's configuration no longer affects it.

The last broker in the list can't be removed.

## Connection status

The status in the header shows whether the selected broker answers Telescopium's request for its entity types. When it doesn't, the status says so and the error is in its tooltip: "The broker could not be reached." when the request didn't get an answer at all, which is also what a missing CORS setting looks like from the browser, or the broker's own status code and message.
