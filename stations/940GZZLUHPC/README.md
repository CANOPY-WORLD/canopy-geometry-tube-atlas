# Hyde Park Corner

Station `940GZZLUHPC`. Lines: Piccadilly. 4 scenes, 3,992,528 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,407,817 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,394,945 |
| [link](scenes/link.js) | Hall between the platforms, escalators, underground ticket hall, and passage and stairs to exit A | 1,072,801 |
| [street](scenes/street.js) | Exit A at street level | 116,965 |

`station.json` places each scene. `parameters.json` lists 90 parameters: 52 inferred, 38 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -11.1 | -10.35 |
| Westbound platform, Piccadilly line | -11.1 | -10.35 |

## Known limits

- The depth of the lower stair flight is worked out from the mapped step count and was not measured directly. The foot is modelled at 11.55 m and may lie between 11.35 and 11.75 m.
- The clearance to the Piccadilly underpass is estimated and has not been verified. The likely estimate leaves 0.7 to 0.8 m; in the worst case the two overlap by about 2.3 m.
- If the underpass is modelled later, this exit must be checked against it again.
- The escalator shaft and ticket hall lie about 16 m west of their mapped position.
- The street stairs are parallel to the ticket hall; the mapped steps are turned by about 6 degrees.
- The plans of the hall and ticket hall are illustrative. Apart from the street exit, sources cover only the platforms between the tracks, two escalators with a fixed stair, a rise of 21.79 m and the absence of a surface building. The eastward direction of the escalators is inferred.
- The escalator foot lies 62 m east of the platform centre. This was worked back so that the shaft and ticket hall stay below ground.
- One street entrance is modelled, at exit A. The real station has several subways to the corners of the junction.
- The inclined escalator vault consists of 40 flat strips, visible at close range.
- Rail level has a single source.
- The ticket gates are about 20 m from the mapped gates.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

No atlas building overlaps this station.

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, National LiDAR Programme surveys P_10768 (7 December 2017 to 24 January 2018) and P_12151 (12 December 2020).
- Rail levels: Transport for London, FOI-0493-2223.
- escalator numbers and rise: <https://www.davros.myzen.co.uk/rail/culg/vertical.html> (facts only).
- platform side: <https://www.davros.myzen.co.uk/rail/culg/piccadilly.html> (facts only).
- platform finish and ring colours: <https://diamondgeezer.blogspot.com/2013/05/piccadilly-tiles.html> (facts only).
- eastbound platform: <https://commons.wikimedia.org/wiki/File:Hyde_Park_Corner_stn_eastbound_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- no surface building: <https://en.wikipedia.org/wiki/Hyde_Park_Corner_tube_station> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
