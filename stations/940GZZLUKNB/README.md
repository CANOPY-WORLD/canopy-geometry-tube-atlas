# Knightsbridge

Station `940GZZLUKNB`. Lines: Piccadilly. 4 scenes, 3,004,674 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,148,919 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,148,853 |
| [link](scenes/link.js) | Cross passages, stairs, passages over the track, escalators, circular ticket hall and stairs to exit D | 609,272 |
| [street](scenes/street.js) | Exit D at the street corner | 97,630 |

`station.json` places each scene. `parameters.json` lists 123 parameters: 81 inferred, 42 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -13.3 | -12.55 |
| Westbound platform, Piccadilly line | -13.3 | -12.55 |

## Known limits

- The platforms lie 1.3 m from the mapped tracks at the middle and 2.3 to 2.4 m at the ends.
- The three escalators towards exit A are not modelled; the passage is closed at x = -56.5 m. Exits B and C have closed shutters.
- Two flights of the fixed stair have no step count in OpenStreetMap and are taken as 17 steps, like the others.
- Headroom on the street stairs falls to 2.3 m next to the street.
- The inclined escalator vault consists of 40 flat strips, visible at close range.
- Flat half-moon faces show on the westbound platform where passages cross above. No photograph of this area was found.
- Ticket hall columns, gate numbers and furnishings, and the widths of the passages and stairs, are illustrative.
- The running tunnels are 5 and 15 cm wider in radius and the westbound edge steps back 5 cm at the approach end, to clear trains on tight curves.
- Mapped footways 183454772 and 746253538 cross the exit D structure.
- The ticket gates are about 9 m from the mapped gates.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 1. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, 2017-2018 and 2020.
- Rail levels: Transport for London, FOI-0493-2223.
- escalator numbers and rise: <https://www.davros.myzen.co.uk/rail/culg/vertical.html> (facts only).
- platform side: <https://www.davros.myzen.co.uk/rail/culg/piccadilly.html> (facts only).
- platform finish and ring colours: <https://diamondgeezer.blogspot.com/2013/05/piccadilly-tiles.html> (facts only).
- 2005 refurbishment: <https://en.wikipedia.org/wiki/Knightsbridge_tube_station> (facts only).
- eastbound platform: <https://commons.wikimedia.org/wiki/File:Knightsbridge_station_eastbound_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- westbound platform: <https://commons.wikimedia.org/wiki/File:Knightsbridge_station_westbound_look_east.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- escalators: <https://commons.wikimedia.org/wiki/File:Escalator_at_Knightsbridge_Underground_Station_-_geograph.org.uk_-_5652795.jpg> (Christine Matthews, CC BY-SA 2.0; viewed only).
- ticket hall: <https://commons.wikimedia.org/wiki/File:Knightsbridge_Underground_Station_(January_2024)_03.jpg> (DiscoA340, CC BY-SA 4.0; viewed only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
