# Train paths and illustrative passenger motion

These 14 files provide train paths for eight stations and illustrative passenger movement for six stations in the [station atlas](https://github.com/CANOPY-WORLD/canopy-geometry-tube-atlas/tree/e82d8356e13c39708aaab87a6e8df58d6f7f8038). The geometry-only release still works on its own. This directory has its own [manifest](manifest.json). It does not replace the original station files, catalog or checksums.

The paths are representative. Service times include assumed stops. Passenger counts, walking routes, train shapes and boarding movements are simulated. No part of this replay represents observed passenger demand, measured clearances or operational advice. There is no affiliation with or endorsement by Transport for London.

## Reading a station

Find its station ID in the manifest. Load the gzip-compressed UTF-8 JSON files listed for that station relative to this directory. Load passenger motion only where the station has a `passengers` entry. Check the stored byte count and SHA-256 before decompression. The manifest also gives a SHA-256 for the decoded bytes. Check the station's base `station.json` hash before applying the paths.

Use the [London Tube scenario snapshot](https://github.com/CANOPY-WORLD/canopy-scenario-london-tube/tree/23e0be682bd4566d3021a088452212ca27f07e54/snapshots/london-tube-single-entry-006) for service events and vehicles. The manifest pins the snapshot, service and both train files. Append each reference path to the snapshot directory. Their original files remain there. A change of timetable, model or platform may invalidate the joins.

The train paths cover 31 platforms and 52 platform and route combinations across eight stations, with 920 stops on 171 trips. The six passenger files contain 12,870 local movements (6,497 boarding and 6,373 alighting). Some movements cover only the platform.

Barons Court and Gloucester Road have train paths only. Their passenger routes do not yet match the new stairs. For these two stations, the manifest omits `passengers` and `passenger_source`. A zero passenger count means no records are supplied.

### Trains

- `routes.json.gz` stores `station`, `routes` and `stops`. Array indices start at zero. Match a route's `id` to the atlas platform and `key` to the scenario service platform. `pattern` identifies the trip pattern, `vehicle` selects the deep or sub-surface model, `travel` gives the sign of local x in the direction of travel, and `door` gives the opening side as seen facing forward.
- Route points are `[s, east, north, height]` in metres. East and north follow the [atlas catalog](../catalog.json) with origin 51.506427° N, 0.200473° W. Heights are relative to Ordnance Datum Newlyn. Along-track distance s increases with travel. Zero is the centre of the stopped train. Each local path extends up to 400 m in each direction, less where the source ends. Interpolate between successive points. Do not extrapolate a path or park a missing train at its endpoint.
- A stop is `[event index, route index, segments]`. Look up arrival, departure and door times in `tour/data/service.json.gz` using the event index. In each segment `[t0, t1, s0, v, a]`, take t in service-day seconds with t0 ≤ t < t1. Set d = t − t0 and s = s0 + v d + ½ a d². Speed and acceleration are in m/s and m/s². The 51 m head-to-centre offset has already been applied. Use the new route for placement. The source station frame and the previous door side can differ.

### Passengers

- `passengers.json.gz` contains pairs of an illustrative ID and a record. `e` is the event index and `trip` its service trip. Join through the stop for e. Retain the source appearance fields. Each leg starts with `[kind, start, end, platform key]`, using the same time base. The interval includes its start and excludes its end.
- A hold (`h`) adds x, height, z and heading in degrees. A walk (`w`), stair (`s`) or escalator (`e`) adds a flat sequence of x, height, z triples. Interpolate by distance. On the platform the local horizontal pair is (x, −z), the vertical value is relative to rail level and a null height uses the platform deck. Use the atlas platform frame to place it. Key −1 denotes an onboard hold in the source vehicle frame. Account for the opening side and model orientation before placing a rider. Do not treat the hold as a fixed world position.
- The opening side changes on five platforms (174 calls). At the door transition, reverse the onboard horizontal coordinates when the original platform side and this route's side differ. Vehicle mesh orientation, bogie placement, carriage-end clearance, kerb heights and visibility at the ends of cutaways are viewer responsibilities. The motion files alone do not guarantee a collision-free rendering.
- Assigned start or end times change for 388 records at Knightsbridge. South Kensington trims 1,047 records at the edge of the available pavement. Use the original snapshot for comparisons of untrimmed activity.
- Small gaps of up to 3.2 mm between successive walking or stair segments affect 1,447 passenger paths at Earl's Court and 1,037 at Turnham Green. These gaps were already present in the converted data. They are separate from the transition into and out of the train.

## Sources and reuse

- **Passenger motion.** BoHan and the CANOPY group produced the representative stations and illustrative journeys in the [original London Tube replay](https://github.com/SRST-by722/london-tube-walk-preview/tree/57f0d341270199a05de1373271496bb1787a0a83/tour). The scenario snapshot preserves those passenger files. These copies have been transformed for the new platforms, doors, stairs and street levels. Source file identities are recorded separately from the transformed hashes.
- **Timetable.** The schedule for 25 June 2026 contains public sector information from the UK Department for Transport's Bus Open Data Service, licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). The CANOPY group's dwell adjustments, vehicle positions and passenger motions are model outputs.
- **Deep train.** BoHan and the CANOPY group's representative six-car train, modelled on 1973 Stock, from the South Kensington study. [Source model](https://github.com/SRST-by722/london-tube-walk-preview/blob/57f0d341270199a05de1373271496bb1787a0a83/tour/models/c5a9c7f75bda42a5e86a3bf96c65db78f3fff4c97d500236bc028c2391d30983.glb.gz).
- **Sub-surface train.** BoHan and the CANOPY group's representative seven-car walk-through train from the London Tube study. [Source model](https://github.com/SRST-by722/london-tube-walk-preview/blob/57f0d341270199a05de1373271496bb1787a0a83/tour/models/fd5eabd8129a378792c18adcac5ef53f8dd41e30680548c775b6549ac5a13d73.glb.gz).
- **Tracks and local context.** © OpenStreetMap contributors under the [Open Database Licence 1.0](https://www.openstreetmap.org/copyright). Surface context follows CANOPY London. UK terrain data © Environment Agency copyright and/or database right 2015. Atlas surveys © Environment Agency copyright and/or database right 2018, 2020, 2021 and 2023 under OGL v3.0. The [atlas notices](../SOURCES.md) cover the remaining sources, including the use of factual rail levels from Transport for London FOI-0493-2223. No source table is supplied.

Retain the [original source notice](https://github.com/SRST-by722/london-tube-walk-preview/blob/57f0d341270199a05de1373271496bb1787a0a83/tour/sources.html) and [snapshot attribution](https://github.com/CANOPY-WORLD/canopy-scenario-london-tube/blob/23e0be682bd4566d3021a088452212ca27f07e54/snapshots/london-tube-single-entry-006/ATTRIBUTION.md). Public availability grants no new blanket licence. Each source retains its own conditions.
