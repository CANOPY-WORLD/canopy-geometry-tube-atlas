# Hammersmith (District and Piccadilly lines)

Station `940GZZLUHSD`. Lines: Piccadilly, District. 6 scenes, 2,792,448 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [ss_northbound](scenes/ss_northbound.js) | Westbound platform, District line (platform 1, south side of the westbound island) | 716,140 |
| [ss_northbound_piccadilly](scenes/ss_northbound_piccadilly.js) | Westbound platform, Piccadilly line (platform 2, north side of the westbound island) | 594,284 |
| [ss_southbound](scenes/ss_southbound.js) | Eastbound platform, Piccadilly line (platform 3, south side of the eastbound island) | 625,100 |
| [ss_southbound_district](scenes/ss_southbound_district.js) | Eastbound platform, District line (platform 4, north side of the eastbound island) | 664,554 |
| [link](scenes/link.js) | Platform stairs, concourse and the covered sections at both ends | 117,679 |
| [street](scenes/street.js) | Ticket gates, passage and street front | 74,691 |

`station.json` places each scene. `parameters.json` lists 116 parameters: 43 inferred, 73 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Westbound platform, District line (platform 1, south side of the westbound island) | 0.9 | 1.85 |
| Westbound platform, Piccadilly line (platform 2, north side of the westbound island) | 0.9 | 1.85 |
| Eastbound platform, Piccadilly line (platform 3, south side of the eastbound island) | 0.9 | 1.85 |
| Eastbound platform, District line (platform 4, north side of the eastbound island) | 0.9 | 1.85 |

## Known limits

- The passage to the street crosses three mapped service roads: 995308588, 40286261 and 299269061. OpenStreetMap places the last two on level 2.
- The shopping centre passage and street front are invented; only their route and level are sourced.
- The platforms run from -62 to 62 m; the mapped outline runs from -54 to 72 m.
- In the first version the station sat about 2 to 3 m north-east of the tracks seen in two Environment Agency laser surveys. This has been corrected. The median difference in each 15 m section is now up to 0.65 m; a second method gives up to 1.1 m in one section. A single comparison can be wrong by about 1.5 m.
- The track position comes from two aerial surveys that both show the tracks from 70 m north-west to 35 m south-east of the middle. The newer survey still shows two track trenches 38 to 48 m south-east. Beyond that the position is extrapolated. The position along the tracks could not be checked.
- Rail level at the east end is about 0.1 to 0.3 m below the ground data, because the tracks are level.
- The glazed vault and white walls rest on four photographs taken by one person on one day in 2008. Later changes were not checked.
- The second exit and the lifts at the east end are not modelled.
- The bus station and shopping centre above the concourse are not modelled.
- The white walls moved with the tracks and keep their distance to them. Between x = 36 and 54 m the south wall stands 2.5 to 3.7 m further from the track than the step in the 2020-2021 ground data. West of x = -45 m the north wall stands about 1 m closer to the track than the step in the 2023 data. The basis notes of these walls quote distances from before the move.
- Frame and truss members are square; the real ones are round tubes.
- The ticket gates are about 7 m, and the passage through the shopping centre about 5.5 m, from their mapped positions.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 2. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2075, National LiDAR Programme surveys P_12150 (4 December 2020 to 21 February 2021) and P_12757 (9 January to 15 March 2023).
- Track position and direction: Environment Agency 1 m first-return surface model, same tile and surveys.
- Rail level: Environment Agency terrain data. The figure in FOI-0493-2223 lies below the ground data and is not used.
- south side of the tracks: <https://commons.wikimedia.org/wiki/File:Hammersmith_(District)_station_westbound_District_look_east.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- north side of the tracks: <https://commons.wikimedia.org/wiki/File:Hammersmith_(District)_station_eastbound_District_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- glazed vault and island: <https://commons.wikimedia.org/wiki/File:Hammersmith_(District)_station_eastbound_Piccadilly_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- trusses between the islands: <https://commons.wikimedia.org/wiki/File:Hammersmith_(District)_station_westbound_Piccadilly_look_east.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- platform arrangement and buildings above: <https://en.wikipedia.org/wiki/Hammersmith_tube_station_(District_and_Piccadilly_lines)> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
