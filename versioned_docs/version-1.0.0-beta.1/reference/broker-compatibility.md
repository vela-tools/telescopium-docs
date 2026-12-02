---
title: Broker compatibility
sidebar_position: 2
description: "Where Scorpio differs from the NGSI-LD specification when reading entities, and how Telescopium handles each difference"
keywords: ["Scorpio", "broker compatibility", "NGSI-LD", "Query Entities"]
---

# Broker compatibility

Telescopium has been tested against Scorpio 6.0.1 only, using the `scorpiobroker/all-in-one-runner` image that the Compose file in the repository runs. Scorpio answers most queries as the NGSI-LD specification says. Where it doesn't, Telescopium works around the difference when it can, and otherwise shows the broker's answer, so that a wrong result is not taken for a right one.

## Differences Telescopium works around

| Scorpio | What Telescopium does |
| --- | --- |
| A `q` with `\|` at the top level, such as `a==1\|b==2`, applies the `type` to the first branch only, and returns entities of other types | Wraps such a `q` in brackets before sending it, `(a==1\|b==2)`, which Scorpio reads correctly |
| `pick` without `id` and `type` returns entities without them | Always adds `id` and `type` to `pick` |
| `idPattern` or `scopeQ` alone are rejected with `400`: the broker wants a type next to them | Sends every type the broker lists when nothing else selects entities |
| `GET /types?details=true` has no attribute kinds | Reads the kinds from `GET /types/{type}` when a type is selected |
| `GET /jsonldContexts` lists a URL that is not a context, ending in `%29%24%25%5E%26` | Leaves it out of the suggestions for the context URL |
| Parameters with characters such as `>`, `\|` or brackets are rejected unless URL-encoded | Encodes every parameter |

## Differences Telescopium shows as they are

| Scorpio | What you see |
| --- | --- |
| `!attr`, "does not have the attribute", fails with `500 Index 0 out of bounds for length 0` | The builder doesn't offer it. In the text mode, the broker's error |
| A range `a..b` fails with `400 syntax error` | The broker's error. Write `a>=1;a<=5` instead of `a==1..5` |
| `orderBy` ignores `;desc`, and `dist-desc` in ordering by distance | Ascending order |
| A JsonProperty key compared with `!=`, such as `config[threshold]!=7`, matches nothing | No results |
| A JsonProperty key two levels deep, such as `config[a][b]==1`, matches nothing | No results |
| `format=concise` fails with `500` for an entity with a multi-instance attribute | The broker's error on the **Raw JSON-LD** tab, in the concise representation |
| A ListProperty whose list holds an object or a list stores that item as `null` | `null` in the list |
| `lang=*` returns one language, not every language | One language in the details |
| `GET /types?details=true` has no entity counts | No counts in the entity types list |
| `GET /info/sourceIdentity` answers with text that is not an identity | "The broker doesn't describe itself" in the broker overview |
| A tenant nothing has been written to answers every request with `404 TenantNotFound` | The broker's error in the connection status |

## Other differences

- Scorpio's default page holds 50 entities and its largest 1,000. Telescopium asks for 10 at a time.
- `GET /entities/{id}` ignores a `type` parameter. Telescopium doesn't send one.
- `POST /entityOperations/query` returns a `Link` to the next page that leaves out the query. Telescopium doesn't use it.
- `GET /info/conformance` answers `405`.
