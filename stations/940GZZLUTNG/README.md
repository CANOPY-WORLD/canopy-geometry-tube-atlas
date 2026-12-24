# Turnham Green

Station `940GZZLUTNG`. Lines: Piccadilly, District. 6 scenes, 2,874,217 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [ss_westbound](scenes/ss_westbound.js) | Westbound platform, District line (platform 1, south side of the westbound island), and south parapet | 666,516 |
| [ss_westbound_piccadilly](scenes/ss_westbound_piccadilly.js) | Westbound platform, Piccadilly line (platform 2, north side of the westbound island) | 631,820 |
| [ss_eastbound](scenes/ss_eastbound.js) | Eastbound platform, Piccadilly line (platform 3, south side of the eastbound island) | 649,855 |
| [ss_eastbound_district](scenes/ss_eastbound_district.js) | Eastbound platform, District line (platform 4, north side of the eastbound island), and northern bank | 638,051 |
| [link](scenes/link.js) | Platform stairs and the passage below the tracks | 171,683 |
| [street](scenes/street.js) | Station building, ticket gates, pavement and the west end wall of the viaduct | 116,292 |

`station.json` places each scene. `parameters.json` lists 106 parameters: 46 inferred, 60 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Westbound platform, District line (platform 1, south side of the westbound island), and south parapet | 10.9 | 11.85 |
| Westbound platform, Piccadilly line (platform 2, north side of the westbound island) | 10.9 | 11.85 |
| Eastbound platform, Piccadilly line (platform 3, south side of the eastbound island) | 10.9 | 11.85 |
| Eastbound platform, District line (platform 4, north side of the eastbound island), and northern bank | 10.9 | 11.85 |

## Known limits

- Bollards stand on mapped footway 576688408 and 0.6 m from footway 1482629385. One street lamp is 1.65 m from the centreline of cycleway 631702667.
- The platforms are about 8 m east of the mapped outline.
- Tracks 1 and 4 are not parallel to OpenStreetMap and differ by 0.94 and 1.29 m at the east end.
- The south parapet may be about 1 m out, because the ground data does not resolve its face.
- The tracks are level and 0.23 to 0.39 m below the ground data.
- Passage finishes and size, and the ticket hall layout, are illustrative. The route, step counts and door position are sourced.
- The southern pavement is at 5.75 m; the 2023 data gives 5.88 to 6.11 m.
- The canopy stops at -61.5 m at the west end; OpenStreetMap continues to -63.6 and -64.8 m.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 5. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2075, 2020-2021 and 2023.
- Rail levels: Transport for London, FOI-0493-2223.
- canopies, stair openings, parapet, bank and station building (2008 and 2009): <https://commons.wikimedia.org/wiki/Category:Turnham_Green_tube_station> (Sunil060902, CC BY-SA 3.0; viewed only).
- interior: <https://commons.wikimedia.org/wiki/File:Turnham_Green_Interior.jpg> (Romazur, CC BY-SA 3.0; viewed only).
- stair opening in 2023: <https://www.geograph.org.uk/photo/7548147> (Mark Percy, CC BY-SA 2.0; viewed only).
- platforms in 2023: <https://www.geograph.org.uk/photo/7465361> (N Chadwick, CC BY-SA 2.0; viewed only).
- platforms in 2023: <https://www.geograph.org.uk/photo/7465363> (N Chadwick, CC BY-SA 2.0; viewed only).
- platforms in 2023: <https://www.geograph.org.uk/photo/7465366> (N Chadwick, CC BY-SA 2.0; viewed only).
- platform arrangement: <https://en.wikipedia.org/wiki/Turnham_Green_tube_station> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
