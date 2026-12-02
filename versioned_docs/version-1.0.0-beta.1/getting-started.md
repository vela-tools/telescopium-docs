---
title: Getting started
sidebar_position: 1
description: "From nothing to a first saved query, with a local Scorpio broker and demo entities"
keywords: ["install", "quick start", "Docker", "Docker Compose", "Scorpio", "first query"]
---

# Getting started

This page takes you from nothing to a first saved query. It runs a local Scorpio broker with Docker Compose, puts demo entities on it, then runs Telescopium from its container image against it. Every address on this page is on your own machine.

## What you need

- Docker with Compose.
- `git`, `curl` and Node.js, for the demo data.
- A current version of Chrome, Edge, Firefox or Safari.

## 1. Start a broker

The Telescopium repository has a Compose file that starts Scorpio and its database:

```bash
git clone https://github.com/vela-tools/telescopium.git
cd telescopium/docker
docker compose up -d
```

Scorpio takes about a minute to start. It is ready when this request prints `200`:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:9090/ngsi-ld/v1/types
```

The broker is published on port 9090. If the port is already in use on your machine, pick another one with `SCORPIO_PORT`, for example `SCORPIO_PORT=9091 docker compose up -d`, and use that port wherever this page says 9090.

## 2. Add demo entities

From the same `docker` directory:

```bash
node seed.mjs
```

It prints what it added:

```
Upserted 123 entities on http://localhost:9090/ngsi-ld/v1: Building=8, AirQualityObserved=24, WaterQualityObserved=12, NoiseLevelObserved=10, ParkingSpot=15, Device=30, Streetlight=18, WeatherObserved=6
```

The entities are spread around Ljubljana. Running the script again updates them instead of adding more. With a port other than 9090, pass the broker URL as an argument: `node seed.mjs http://localhost:9091/ngsi-ld/v1`.

## 3. Run Telescopium

Run the image, pointed at the broker:

```bash
docker run --rm -p 7362:7362 \
  -e TELESCOPIUM_BROKER_URL=http://localhost:9090/ngsi-ld/v1 \
  -e TELESCOPIUM_BROKER_NAME="Local Scorpio" \
  ghcr.io/vela-tools/telescopium:latest
```

Open http://localhost:7362. The header shows "Local Scorpio" as the selected broker, with its connection status. The broker URL is the address your browser uses to reach the broker, since Telescopium runs in the browser. The Compose file already allows the origin `http://localhost:7362` in Scorpio's CORS settings.

The **Entity types** list on the left shows the eight demo types.

## 4. Run a query

Under **Entity types**, pick `AirQualityObserved`. Under **Query**, set the condition to `pm10`, `>`, `50`, then choose **Run**.

The grid lists the 8 air quality stations whose `pm10` is above 50. It starts with the `id` and `type` columns; choose **Columns** above the grid to add `pm10` and the other attributes.

Select a row. The details panel below the grid shows the station's attributes, with their type, value and unit, and the **Raw JSON-LD** tab shows the entity as the broker returned it.

To see the query as the broker receives it, switch from **Builder** to **Text**:

```
type=AirQualityObserved&q=pm10>50
```

The text mode accepts any Query Entities parameter of NGSI-LD. Add `;pm25>20` to the end of the `q` and choose **Run** again to narrow the result.

## 5. Save the query

Choose **Save**, name the query `PM10 over 50`, and choose **Save Query**. It appears under **Saved queries**, and it is stored on the broker as a `TelescopiumQuery` entity, so anyone who opens Telescopium against the same broker sees it.

Choose **New query** to clear the builder, then the run button next to `PM10 over 50` to run it again.

## Clean up

Stop Telescopium with `Ctrl+C`. Stop the broker and delete its data, including the saved query, from the `docker` directory:

```bash
docker compose down -v
```

## Next

- Point Telescopium at your own broker: [Deployment](deployment.md) covers the image, its configuration, and the CORS settings the broker needs.
- [The query builder](guides/query-builder.md) explains every part of the query, and what the text mode accepts.
- [Known limitations](known-limitations.md) lists what this beta does not do yet.
