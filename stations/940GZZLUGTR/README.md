# Gloucester Road

Station `940GZZLUGTR`. Lines: Piccadilly, District, Circle. 7 scenes, 4,681,732 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,450,038 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,402,857 |
| [ss_circle_westbound](scenes/ss_circle_westbound.js) | Westbound platform, Circle line (south side of the island) | 487,379 |
| [ss_district_westbound](scenes/ss_district_westbound.js) | Westbound platform, District line (platform 1, by the south wall) | 571,227 |
| [ss_eastbound](scenes/ss_eastbound.js) | Eastbound platform, District and Circle lines (north side of the island), and the disused platform | 579,568 |
| [link](scenes/link.js) | Platform stairs, footbridge and street stairs | 91,469 |
| [street](scenes/street.js) | Station building and forecourt | 99,194 |

`station.json` places each scene. `parameters.json` lists 123 parameters: 45 inferred, 78 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -12.6 | -11.85 |
| Westbound platform, Piccadilly line | -12.6 | -11.85 |
| Westbound platform, Circle line (south side of the island) | 0 | 0.95 |
| Westbound platform, District line (platform 1, by the south wall) | 0 | 0.95 |
| Eastbound platform, District and Circle lines (north side of the island), and the disused platform | 0 | 0.95 |

## Known limits

- The two deep tracks lie 2.1 m from OpenStreetMap on average and 2.9 m at most. The mapped tracks are about 5.6 m apart, which leaves no room for two platforms.
- The deep platforms are positioned along the track by the middle of one mapped outline, which carries a note that it was not surveyed.
- The sub-surface platforms are 124 m long and the deep ones 108 m, against 96 to 98 m for the mapped outlines.
- The narrow walkways behind the deep platforms end at a dark panel. The passages, lifts and lift lobbies are not modelled, although signs point to them.
- The station door faces south, about 30 m from Gloucester Road. The real street entrance is on Gloucester Road.
- The deck ends just beyond the platforms; in reality it continues about 40 m further west. The shopping centre and homes above it are not modelled.
- The station building follows a general description only: one storey, yellow brick, arched windows.
- Sub-surface rail level was checked at the west end only. Deep rail level has a single source.
- The disused platform is sourced, its width is illustrative and its artwork is not drawn.
- Ring spacing (3.4 m) and width (0.3 m) are illustrative. The dark green wall band is not modelled separately.
- The two stairs to the sub-surface platforms are about 5 m from their mapped positions.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 2. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, 2017-2018 and 2020.
- Rail levels: Transport for London, FOI-0493-2223.
- platform side: <https://www.davros.myzen.co.uk/rail/culg/piccadilly.html> (facts only).
- platform finish and ring colours: <https://diamondgeezer.blogspot.com/2013/05/piccadilly-tiles.html> (facts only).
- deep eastbound platform: <https://commons.wikimedia.org/wiki/File:Gloucester_Road_stn_Piccadilly_eastbound_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- deep westbound platform: <https://commons.wikimedia.org/wiki/File:Gloucester_Road_stn_Piccadilly_westbound_look_east.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- dark green rings: <https://commons.wikimedia.org/wiki/File:Piccadilly_Line_platform_at_Gloucester_Road_Underground_Station.jpg> (chris.rycroft, CC BY 2.0; viewed only).
- platform arrangement: <https://commons.wikimedia.org/wiki/File:Layout_of_Gloucester_Road_station_platforms.png> (David Cane, CC BY-SA 3.0; viewed only).
- deck over the sub-surface platforms and the disused platform: <https://en.wikipedia.org/wiki/Gloucester_Road_tube_station> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
