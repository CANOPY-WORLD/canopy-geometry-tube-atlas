# South Kensington

Station `940GZZLUSKS`. Lines: Piccadilly, District, Circle. 7 scenes, 5,469,835 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,512,271 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,514,379 |
| [ss_westbound](scenes/ss_westbound.js) | Westbound platform, Circle and District lines (south side of the island) | 756,397 |
| [ss_eastbound](scenes/ss_eastbound.js) | Eastbound platform, Circle and District lines (north side of the island) | 726,724 |
| [link_deep](scenes/link_deep.js) | Deep platforms to street | 776,208 |
| [link_shallow](scenes/link_shallow.js) | Sub-surface platforms to street | 95,066 |
| [street](scenes/street.js) | Street entrance | 88,790 |

`station.json` places each scene. `parameters.json` lists 106 parameters: 54 inferred, 52 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -10.9 | -10.15 |
| Westbound platform, Piccadilly line | -16.5 | -15.75 |
| Westbound platform, Circle and District lines (south side of the island) | 0 | 0.95 |
| Eastbound platform, Circle and District lines (north side of the island) | 0 | 0.95 |

## Known limits

- The deep eastbound platform is up to 5.0 m from the mapped track at its west end.
- The westbound cross passage ends at a dark panel beyond the corner. The route to the escalators is not modelled.
- The platform edge steps back by 5 cm at the east end of the westbound platform; a real edge would taper.
- Both escalator flights rise 6.71 m. CULG lists 10.52 m and 6.74 m, and neither pairing reaches the modelled street level.
- The retaining walls differ from the ground data by more than 3 m at 8 of the compared sections.
- Some gaps a few millimetres wide remain in the deep level linings and show only at grazing angles.
- The arcade shops overlap the mapped pedestrian way 389420701.
- The two stairs from the sub-surface level to the street are about 16 m from the mapped stairs and face a different way.
- The foot of the stair to the sub-surface platform is about 4 m from its mapped position.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 3. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, 2017-2018 and 2020.
- Rail levels: Transport for London, FOI-0493-2223.
- presence and colour of the tile rings, personal blog: <http://www.plog.co.uk/the-curry-underground/south-kensington-station-khans-of-kensington/> (facts only).
- escalator numbers and rise: <https://www.davros.myzen.co.uk/rail/culg/vertical.html> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
