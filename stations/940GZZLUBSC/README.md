# Barons Court

Station `940GZZLUBSC`. Lines: Piccadilly, District. 6 scenes, 2,661,285 bytes.

| Scene | Content | Bytes |
|---|---|---:|
| [ss_eastbound](scenes/ss_eastbound.js) | Eastbound platform, District line (north side of the north island) | 564,806 |
| [ss_eastbound_piccadilly](scenes/ss_eastbound_piccadilly.js) | Eastbound platform, Piccadilly line (south side of the north island) | 525,507 |
| [ss_westbound](scenes/ss_westbound.js) | Westbound platform, Piccadilly line (north side of the south island) | 529,426 |
| [ss_westbound_district](scenes/ss_westbound_district.js) | Westbound platform, District line (south side of the south island) | 714,076 |
| [link](scenes/link.js) | Platform stairs and rear landing above the railway | 161,329 |
| [street](scenes/street.js) | Station building and road bridge | 166,141 |

`station.json` places each scene. `parameters.json` lists 85 parameters: 35 inferred, 50 illustrative, none measured.

## Levels

Metres above Ordnance Datum.

| Platform | Top of rail | Platform surface |
|---|---:|---:|
| Eastbound platform, District line (north side of the north island) | 1.9 | 2.85 |
| Eastbound platform, Piccadilly line (south side of the north island) | 2.1 | 2.85 |
| Westbound platform, Piccadilly line (north side of the south island) | 2.3 | 2.85 |
| Westbound platform, District line (south side of the south island) | 1.9 | 2.85 |

## Known limits

- The 8 m width of Gliddon Road is inferred. The bridge edges read from the ground data are uncertain by about 1 m.
- The front of the station building stands about 11.5 m west of the front in the ground data, so the forecourt is wider than the real one.
- The real tracks curve through the station and bulge about 2 m north at the middle; the modelled tracks are straight.
- The south retaining wall stands 2.3 m from the track centre, the closest that clears trains. The ground data puts the real wall up to 3 m away from this line.
- The bays and materials of the station building are sourced; widths and heights are illustrative. The real building is deeper than the modelled 5.7 m.
- The ground outside is level at 6.1 m. Ground data gives 6.1 m at the south end, 5.4 m outside the south door and 5.2 m at the north end.
- The model has a second door on the south side. OpenStreetMap maps one entrance only, at the front on Gliddon Road. The ticket gates are about 8 m, and the platform stairs about 5 m, from their mapped positions.
- The platforms and tracks are straight and level. Where the real alignment curves or slopes, the model departs from it.
- Glass is opaque because the scene commands have no transparency.
- Sign wording, display times, advertisements and shopfronts are illustrative.

## Buildings in the London Geometry Atlas

Buildings or landmarks that need a change at this station: 7. See [`building_overlaps.csv`](../../building_overlaps.csv).

## Sources

- Plan positions and tracks: OpenStreetMap.
- Ground levels: Environment Agency 1 m terrain data, tile TQ2075, National LiDAR Programme surveys P_12150 (4 December 2020 to 21 February 2021) and P_12757 (9 January to 15 March 2023).
- Rail levels: Transport for London, FOI-0493-2223.
- station building, rear landing, stairs, canopy (1931 rebuilding, corrugated iron) and benches: <https://historicengland.org.uk/listing/the-list/list-entry/1358562> (text (c) Historic England, OGL v3.0).
- platform arrangement: <https://en.wikipedia.org/wiki/Barons_Court_tube_station> (facts only).
- platform arrangement: <https://davros.myzen.co.uk/rail/culg/> (facts only).

Licences are listed in [SOURCES.md](../../SOURCES.md).
