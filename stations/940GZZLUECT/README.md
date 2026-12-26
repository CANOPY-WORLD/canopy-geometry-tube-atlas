# Earl's Court

Station `940GZZLUECT`. Lines: Piccadilly, District. 8 scenes, 6,122,485 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [eastbound](scenes/eastbound.js) | Eastbound platform, Piccadilly line | 1,396,924 |
| [westbound](scenes/westbound.js) | Westbound platform, Piccadilly line | 1,348,689 |
| [ss_southbound](scenes/ss_southbound.js) | Westbound platform, District line (platform 4, south side of the westbound island), and south wall | 877,661 |
| [ss_southbound_district](scenes/ss_southbound_district.js) | Westbound platform, District line (platform 3, north side of the westbound island) | 719,376 |
| [ss_northbound](scenes/ss_northbound.js) | Eastbound platform, District line (platform 2, south side of the eastbound island) | 758,356 |
| [ss_northbound_district](scenes/ss_northbound_district.js) | Eastbound platform, District line (platform 1, north side of the eastbound island), and north wall | 760,571 |
| [link](scenes/link.js) | Platform stairs, concourse above the tracks and three footbridges | 156,062 |
| [street](scenes/street.js) | Ticket gates, exit hall, street front, pavement and crossings | 104,846 |

`station.json` places each scene. `parameters.json` lists 174 parameters: 78 inferred, 96 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, Piccadilly line | -12.6 | -11.85 |
| Westbound platform, Piccadilly line | -12.6 | -11.85 |
| Westbound platform, District line (platform 4, south side of the westbound island), and south wall | 2.2 | 3.15 |
| Westbound platform, District line (platform 3, north side of the westbound island) | 2.2 | 3.15 |
| Eastbound platform, District line (platform 2, south side of the eastbound island) | 2.2 | 3.15 |
| Eastbound platform, District line (platform 1, north side of the eastbound island), and north wall | 2.2 | 3.15 |

## Known limits

- The pavement guard railing has a 3.2 m gap where mapped footway 833168057 passes. The width of the gap is inferred.
- The west footbridge stands at x = -83 m, beyond the modelled tracks, which end at -70 m.
- The footbridge leg towards Warwick Road stops at (-92, -2.3). The remaining 70 m and the Warwick Road entrance are not modelled.
- The west footbridge has one column fewer than expected. A column between tracks 2 and 3 would leave 5 cm to passing trains, so the deck spans 13.7 m.
- The deep passage openings are at x = 26 and 72 m (eastbound) and 36 and 82 m (westbound). OpenStreetMap draws the connecting passages at 68 and 75 m.
- The deep platforms are 108 m long and about 5 m east of the mapped outline, which is about 134 m long. The escalators and lifts to them are not modelled.
- The stair opening to the Piccadilly line on the island goes down 3.2 m and then closes.
- The train shed is about 5 m narrower than the one in the London Geometry Atlas, to clear neighbouring buildings.
- Concourse ends, exit hall width, gate numbers and the spacing and size of the roof ironwork are illustrative.
- The two stairs of the west footbridge are 9 to 10 m from the mapped stairs.
- OpenStreetMap maps only a 2.6 to 2.8 m length of the stairs on the two islands. The modelled stairs are about 9 m long, so their feet are about 6.5 m from the mapped ends.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 5. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2575, National LiDAR Programme surveys P_10768 (7 December 2017 to 24 January 2018) and P_12151 (12 December 2020).
- Rail levels: Transport for London, FOI-0493-2223.
- platform side: <https://www.davros.myzen.co.uk/rail/culg/piccadilly.html> (facts only).
- platform finish and ring colours: <https://diamondgeezer.blogspot.com/2013/05/piccadilly-tiles.html> (facts only).
- train shed and islands: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_stn_eastbound_District_platform_2_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- platform stairs and concourse: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_stn_eastbound_District_platform_2_look_east1.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- westbound island: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_stn_westbound_District_platform_3_look_east.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- street front and crossings: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_stn_eastern_entrance.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- deep platforms and tile rings: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_stn_Piccadilly_eastbound_look_west.JPG> (Sunil060902, CC BY-SA 3.0; viewed only).
- train shed: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_Station_-_geograph.org.uk_-_4160382.jpg> (N Chadwick, CC BY-SA 2.0; viewed only).
- west gable and middle footbridge: <https://commons.wikimedia.org/wiki/File:Earl%27s_Court_District_Line_station,_view_westbound_from_the_eastbound_platform_-_geograph.org.uk_-_6575485.jpg> (Stefan Czapski, CC BY-SA 2.0; viewed only).
- recent appearance: <https://commons.wikimedia.org/wiki/File:Busy_Earl%27s_Court_station,_from_Platforms_1_%26_2,_July_2022_26.jpg> (TheFrog001, CC0; viewed only).
- step counts: <https://londondrum.com/transport/trains.php?station=earls-court> (facts only).
- National Heritage List entry 1358162, read from this copy: <https://britishlistedbuildings.co.uk/101358162-earls-court-station-earls-court-ward> (text (c) Historic England, OGL v3.0).
- museum object title for the platform tiles: <https://www.ltmuseum.co.uk/collections/collections-online/infrastructure/item/1996-840> (title only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
