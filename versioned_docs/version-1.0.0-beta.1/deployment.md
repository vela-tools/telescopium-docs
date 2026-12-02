---
title: Deployment
sidebar_position: 2
description: "The container image, verifying it, its configuration, and what the broker and the network need"
keywords: ["container image", "GHCR", "Docker", "cosign", "configuration", "CORS", "content security policy"]
---

# Deployment

Telescopium ships as a container image, `ghcr.io/vela-tools/telescopium`. The image serves the built application with nginx, as an unprivileged user, on port 7362. There is no backend to run beside it and no database to provision: everything Telescopium stores lives either on the broker or in the browser. [How Telescopium works](index.mdx#how-telescopium-works) shows how the parts connect.

## Run the image

```bash
docker run -p 7362:7362 \
  -e TELESCOPIUM_BROKER_URL=https://broker.example.com/ngsi-ld/v1 \
  -e TELESCOPIUM_BROKER_NAME="My broker" \
  ghcr.io/vela-tools/telescopium:latest
```

The image has a health check that requests the application from inside the container.

## Verify the image

Every image is signed and carries a build provenance attestation. Verify both before running it:

```bash
cosign verify ghcr.io/vela-tools/telescopium:latest \
  --certificate-identity-regexp '^https://github.com/vela-tools/telescopium/' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
gh attestation verify oci://ghcr.io/vela-tools/telescopium:latest --repo vela-tools/telescopium
```

## Configuration

The image reads two environment variables when the container starts:

| Variable | Default | Purpose |
| --- | --- | --- |
| `TELESCOPIUM_BROKER_URL` | `http://localhost:9090/ngsi-ld/v1` | The NGSI-LD API of the broker selected on first load, as the browser reaches it |
| `TELESCOPIUM_BROKER_NAME` | `Local broker` | The name shown for that broker |

The container writes them to `/config.json`, which the application loads when it opens. Changing them needs a restart of the container, not a new image.

They set only the first broker. Once a browser has saved a list of brokers, it uses that list and no longer reads the configuration. Users add, edit and remove brokers in the application, each with its own JSON-LD context and tenant, as [Brokers](guides/brokers.md) describes.

The broker URL is used by the browser, not by the container. It has to be an address the people using Telescopium can reach from their machines.

## What the broker needs

**CORS.** Telescopium calls the broker from the browser, so the broker has to allow Telescopium's origin, the scheme, host and port Telescopium is opened from, in its CORS settings. Without it, the browser blocks every response from the broker, and Telescopium cannot use it. The broker also has to expose the `Link` and `NGSILD-Results-Count` response headers, which carry the JSON-LD context of an answer and the number of matching entities. Otherwise the browser hides them from Telescopium. Scorpio takes these settings as environment variables:

```sh
QUARKUS_HTTP_CORS_ENABLED=true
QUARKUS_HTTP_CORS_ORIGINS=https://telescopium.example.com
QUARKUS_HTTP_CORS_EXPOSED_HEADERS=Link,NGSILD-Results-Count
```

**Write access for saved queries.** Saved queries are stored on the broker as entities of their own type. Reading entities is enough to browse and query; saving, updating and deleting a query needs permission to create, change and delete those entities.

**NGSI-LD v1.9.1.** Telescopium sends queries as ETSI GS CIM 009 v1.9.1 defines them. It has been tested against Scorpio only, and Scorpio rejects or ignores some valid queries, as [broker compatibility](reference/broker-compatibility.md) lists.

## Network and access

:::danger[Telescopium has no logins]

Anyone who can open Telescopium can read every entity the broker allows, and change or delete every saved query, on the brokers it reaches. Do not expose Telescopium, or the brokers it uses, on a network you do not trust without an authenticating proxy in front of both.

:::

The image sets a content security policy that lets Telescopium load scripts, styles, fonts and images only from itself. Network requests, on the other hand, are allowed to any `http` or `https` address, since users can add any broker they like.

## Browsers

Telescopium supports the browsers in [Baseline Widely available](https://web.dev/baseline): Chrome, Edge, Firefox and Safari released in about the last two and a half years.
