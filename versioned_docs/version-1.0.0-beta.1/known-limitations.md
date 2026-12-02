---
title: Known limitations
sidebar_position: 5
description: "What this beta does not do yet: no logins, Scorpio only, sorting and filters per page, a circle as the only drawn region, and no history, map or live updates"
keywords: ["known limitations", "beta", "Scorpio", "security"]
---

# Known limitations

Telescopium is in beta and has not been independently audited. This page lists what this release does not do yet, so you can plan around it. The missing logins and the broker behaviour below are not vulnerabilities in Telescopium: access control is the job of the broker and of the proxy in front of it.

:::danger[No logins]

Telescopium has no logins of its own. Anyone who can open it can read every entity the broker allows, and change or delete every saved query. Do not expose Telescopium, or the brokers it uses, on a network you do not trust without an authenticating proxy in front of both.

:::

:::warning[Tested against Scorpio only]

Telescopium has been tested against Scorpio 6.0.1 only. Scorpio rejects or ignores some valid queries, such as `!attr`, ranges and descending order. [Broker compatibility](reference/broker-compatibility.md) lists them.

:::

## Results

**Sorting and the column filters apply to the current page only.** The grid shows 10 entities at a time, and a filter or a sort by column works on those 10. To filter across every match, add a condition to the query. To order the results on the broker, type `orderBy` in the text mode; Scorpio orders ascending only.

**The count in the status bar is not the number of matches.** It counts the entities on the broker's first page of results, at most 50 on Scorpio. The counter under the grid gives the number of matches.

**`limit` and `offset` typed in the text mode have no effect on the grid**, which pages by itself.

**No history, no map, and no live updates.** Telescopium shows each entity as it is now, as a row in a grid. It does not read the temporal API, and the results don't refresh on their own.

## The query builder

**The builder draws only a circle.** Other geometries and relations can be typed in the text mode.

**The builder combines conditions with AND only.** OR, brackets, sub-properties and keys inside a JsonProperty can be typed in the text mode.

**Attribute kinds are known only for the selected types.** Telescopium reads them from the broker when you select a type. An attribute that has different kinds on different types is offered with the operators that fit all of them.

**The preset locations are fixed.** They are the districts of Ljubljana, where the demo data lies. A preset you add lasts until the page is reloaded.

## Saved queries

**Deleting a saved query does not ask first**, and deletes it for everyone using the broker.

## Writing

**Telescopium only reads entities.** The only thing it writes to a broker is its saved queries.

## Brokers

**The list of brokers is kept per browser.** It is not shared, and the configured broker from the container's configuration is used only the first time a browser opens Telescopium. After that, the list in the browser is used.

## What comes next

The [roadmap](roadmap.md) says which of these are planned.
