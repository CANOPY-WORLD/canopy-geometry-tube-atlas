# CANOPY Geometry · London Underground atlas

This repository will hold versioned station and line data for the [London Underground viewer](https://canopy-world.github.io/canopy-geometry-tube/).

## Contributing

Open data pull requests against `main`. Include the source credits, coordinate reference, units and any limits on the geometry with each dataset. Keep raw meshes and textures local.

Once a data change is merged, reference its full commit SHA in the [viewer repository](https://github.com/CANOPY-WORLD/canopy-geometry-tube). This keeps each viewer release paired with the data it was tested against.

## Stations

Editable geometry for eight London Underground stations on the Piccadilly line in west London, including their District and Circle line platforms where present. Each scene is a JavaScript file that uses only the public Canopy scene commands.

| Station | Lines | Scenes | MB |
|---|---|---:|---:|
| [South Kensington](stations/940GZZLUSKS/) | Piccadilly, District, Circle | 7 | 5.47 |
| [Knightsbridge](stations/940GZZLUKNB/) | Piccadilly | 4 | 3.00 |
| [Hyde Park Corner](stations/940GZZLUHPC/) | Piccadilly | 4 | 3.99 |
| [Gloucester Road](stations/940GZZLUGTR/) | Piccadilly, District, Circle | 7 | 4.68 |
| [Earl's Court](stations/940GZZLUECT/) | Piccadilly, District | 8 | 6.12 |
| [Barons Court](stations/940GZZLUBSC/) | Piccadilly, District | 6 | 2.66 |
| [Hammersmith (District and Piccadilly lines)](stations/940GZZLUHSD/) | Piccadilly, District | 6 | 2.79 |
| [Turnham Green](stations/940GZZLUTNG/) | Piccadilly, District | 6 | 2.87 |

The 48 scenes total 31.6 MB. Every scene stays below 8 MiB, 50,000 nodes and 100,000 calls, and uses only the public scene commands.

## Files

| Path | Content |
|---|---|
| `catalog.json` | Stations, paths and coordinate reference |
| `stations/<id>/scenes/*.js` | Geometry. Annotations give each part's name, status and basis |
| `stations/<id>/station.json` | Position, heading and levels of each platform, and the platform that places each scene |
| `stations/<id>/parameters.json` | Dimensions, each with its status and basis |
| `stations/<id>/README.md` | Levels, known limits and sources |
| `CHANGES.md` | Differences from the published version of these stations |
| `building_overlaps.csv` | 25 buildings and landmarks in the London Geometry Atlas that need a change next to these stations |
| `files.csv` | Size and SHA-256 of every other file |
| `tools/verify.mjs` | Checks the files against `files.csv` and reads every scene: `node tools/verify.mjs` |

`<id>` is the station's NaPTAN code, such as `940GZZLUSKS`.

## Coordinates

All lengths are metres and all angles are radians unless stated otherwise. The world frame is east, north, up, with its origin at latitude 51.506427, longitude -0.200473:

    east  = (longitude + 0.200473) * 69288.23952559766
    north = (latitude - 51.506427) * 111319.49079327358

Heights are above Ordnance Datum Newlyn. TfL level figures are 100 m higher and were reduced by 100.

In a scene, x runs along the track, y across it and z up. Zero is the top of the rail on the track centreline. To place a scene, find its `placed_by` platform in `station.json` and apply that platform's origin and heading:

    east  = origin[0] + x * cos(heading) - y * sin(heading)
    north = origin[1] + x * sin(heading) + y * cos(heading)
    up    = origin[2] + z

`travel` gives the direction of trains along x. `train_profile` names the train type the platform was checked against. Some scene ids say northbound or southbound where the line runs east and west; the scene titles give the correct direction.

## Accuracy

Nothing was measured on site. The parameters comprise 434 inferred and 489 illustrative values. An inferred value comes from a listed source, a calculation or an earlier Canopy model of the same station, and its basis says which. An illustrative value is plausible and has no source. Mapped data gives plan positions, stairs and passages. Ground data gives street and open track levels. Material and finish descriptions come from listed building records and photographs, which were viewed and not copied.

Open tracks were compared with two Environment Agency laser surveys, after allowing for the local offset between the base map and each survey. Barons Court, Turnham Green and the South Kensington District and Circle platforms agree within 2 m. Hammersmith was about 2 to 3 m north-east of the surveyed tracks in the first version and has been moved. The median difference in each 15 m section is now up to 0.65 m; a second method gives up to 1.1 m in one section. A single comparison can be wrong by about 1.5 m. The other platforms are covered or underground and could not be checked.

After the first version, doors, stairs, escalators, gates and passages were compared with OpenStreetMap. Differences of more than 3 m are listed on the station pages; most are planned for a later update. OpenStreetMap is mapped by volunteers and was not checked against drawings.

These limits apply to all eight stations:

- Tracks and platforms are straight and level.
- Glass is opaque.
- Signs, departure times, advertisements and shops are illustrative. The scenes contain no operator roundel, National Rail symbol, company logo or real shop name.
- Lifts and some passages and exits are missing. The station pages list them.

Two conflicts with mapped ways remain: footways cross the exit D structure at Knightsbridge, and the Hammersmith passage crosses three service roads. The station pages give the way numbers.

Some street furniture at Knightsbridge also stands on or too close to mapped footways. Three bollards stand on ways 746253538 and 183454772, and a fourth is 0.99 m from way 1561941744. The finger post is 0.56 m from way 1412094983 and the street lamp 0.73 m from way 746253538.

Four stations include a short piece of carriageway in `street.js`. Where a separate road layer is shown, hide these parts to avoid two surfaces in the same place. Every name starts with `world/street/`.

| Station | Carriageway | Road markings, same group | Area (m2) |
|---|---|---|---:|
| South Kensington | `in_place/frame/pavement/carriageway` | `double_yellow0`, `double_yellow1` | 12 |
| Knightsbridge | `frame/exit/at_street/pavement/carriageway` | `red0`, `red1` | 32 |
| Earl's Court | `crossings/road` | `studs`, `stop_lines` | 136 |
| Barons Court | `frame/pavement/carriageway` | `centre_line`, `yellow0`, `yellow1` | 318 |

At Barons Court this surface is also the deck of the road bridge. Without it the tracks show from above, so keep it unless the road layer has its own bridge deck.

Do not use this package for wayfinding, evacuation planning or engineering.

## Buildings

The package contains no building copies. In the London Geometry Atlas, some buildings and landmarks occupy the same space as these stations. If they stay unchanged, walls cross tracks and platforms at several stations, and Turnham Green's platforms are hidden inside solid blocks. `building_overlaps.csv` lists each building and a suggested change.

## Passengers and trains

The package contains no passenger or train data, and the scenes display without them. Rail levels and some platform positions differ from the earlier model, so train paths also need to change before these stations replace it. [CHANGES.md](CHANGES.md) lists the differences. The passenger paths published in [canopy-scenario-london-tube](https://github.com/CANOPY-WORLD/canopy-scenario-london-tube) follow earlier versions of these stations and need to be recomputed for this geometry. The earlier scenario repository is unchanged.

## Licence

Public availability does not grant a new blanket license: retain each source's notices and usage restrictions. Sources and their licences are in [SOURCES.md](SOURCES.md).
