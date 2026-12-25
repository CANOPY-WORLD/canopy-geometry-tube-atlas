# Hyde Park Corner

Station `940GZZLUHPC`. Lines: Piccadilly. 4 scenes, 3,903,392 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,407,817 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,394,945 |
| [link](scenes/link.js) | Hall between the platforms, escalators, underground ticket hall and street stairs | 1,007,286 |
| [street](scenes/street.js) | Street entrance | 93,344 |

`station.json` places each scene. `parameters.json` lists 78 parameters: 41 inferred, 37 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -11.1 | -10.35 |
| Westbound platform, Piccadilly line | -11.1 | -10.35 |

## Known limits

- The street exit parapet crosses mapped footway 667524796, and footway 667524797 passes 0.6 m from it. The conflict is not resolved in this version.
- Street furniture is too close to the carriageway: 0.57 m from the centreline of way 1055437216, 1.30 m from way 1069615486 and 2.21 m from way 3995487.
- The plans of the hall, ticket hall and exit are illustrative. Sources cover only the platforms between the tracks, two escalators with a fixed stair, a rise of 21.79 m and the absence of a surface building. The eastward direction of the escalators is inferred.
- The escalator foot lies 62 m east of the platform centre. This was worked back so that the shaft and ticket hall stay below ground.
- One street entrance is modelled. The real station has several subways to the corners of the junction.
- The inclined escalator vault consists of 40 flat strips, visible at close range.
- Rail level has a single source.
- The street rises gently from west to east in reality and is level here.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

No atlas building overlaps this station.

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, 2017-2018 and 2020.
- Rail levels: Transport for London, FOI-0493-2223.
- escalator numbers and rise: <https://www.davros.myzen.co.uk/rail/culg/vertical.html> (facts only).
- platform side: <https://www.davros.myzen.co.uk/rail/culg/piccadilly.html> (facts only).
- platform finish and ring colours: <https://diamondgeezer.blogspot.com/2013/05/piccadilly-tiles.html> (facts only).
- eastbound platform: <https://commons.wikimedia.org/wiki/File:Hyde_Park_Corner_stn_eastbound_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- no surface building: <https://en.wikipedia.org/wiki/Hyde_Park_Corner_tube_station> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
