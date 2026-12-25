# Changes from the earlier model

The earlier model is the version of these eight stations now published in [canopy-scenario-london-tube](https://github.com/CANOPY-WORLD/canopy-scenario-london-tube).

## Tracks and platforms

`Rail` is the top of rail in metres above Ordnance Datum. `Shift` is the horizontal distance between the old and new platform origins, and `Turn` is the change of heading. A turn of about 180 degrees moves the platform to the other side of its track. All 31 earlier rail levels, origins and headings come from the published version.

| Platform | Earlier rail | Rail | Shift (m) | Turn (degrees) |
|---|---:|---:|---:|---:|
| South Kensington: Eastbound platform, Piccadilly line | -21.85 | -10.90 | 5.5 | 0 |
| South Kensington: Westbound platform, Piccadilly line | -16.01 | -16.50 | 21.6 | 180 |
| South Kensington: Westbound platform, Circle and District lines | 3.49 | 0.00 | 0.0 | 0 |
| South Kensington: Eastbound platform, Circle and District lines | 3.49 | 0.00 | 0.0 | 0 |
| Knightsbridge: Eastbound platform, Piccadilly line | -16.51 | -13.30 | 14.7 | 6 |
| Knightsbridge: Westbound platform, Piccadilly line | -12.92 | -13.30 | 14.0 | 5 |
| Hyde Park Corner: Eastbound platform, Piccadilly line | -2.55 | -11.10 | 0.0 | 180 |
| Hyde Park Corner: Westbound platform, Piccadilly line | 2.93 | -11.10 | 0.0 | 180 |
| Gloucester Road: Eastbound platform, Piccadilly line | -14.49 | -12.60 | 20.1 | 2 |
| Gloucester Road: Westbound platform, Piccadilly line | -14.48 | -12.60 | 58.5 | 2 |
| Gloucester Road: Westbound platform, Circle line | 4.54 | 0.00 | 0.0 | 0 |
| Gloucester Road: Westbound platform, District line (platform 1) | 4.54 | 0.00 | 0.0 | 0 |
| Gloucester Road: Eastbound platform, District and Circle lines | 4.54 | 0.00 | 0.0 | 0 |
| Earl's Court: Eastbound platform, Piccadilly line | -15.23 | -12.60 | 0.2 | 180 |
| Earl's Court: Westbound platform, Piccadilly line | -15.23 | -12.60 | 0.2 | 180 |
| Earl's Court: Westbound platform, District line (platform 4) | 4.92 | 2.20 | 0.0 | 0 |
| Earl's Court: Westbound platform, District line (platform 3) | 4.92 | 2.20 | 0.0 | 0 |
| Earl's Court: Eastbound platform, District line (platform 2) | 4.92 | 2.20 | 0.0 | 0 |
| Earl's Court: Eastbound platform, District line (platform 1) | 4.92 | 2.20 | 0.0 | 0 |
| Barons Court: Eastbound platform, District line | 2.05 | 1.90 | 1.7 | 0 |
| Barons Court: Eastbound platform, Piccadilly line | 2.05 | 2.10 | 0.3 | 0 |
| Barons Court: Westbound platform, Piccadilly line | 2.05 | 2.30 | 0.5 | 0 |
| Barons Court: Westbound platform, District line | 2.05 | 1.90 | 1.6 | 0 |
| Hammersmith (District and Piccadilly lines): Westbound platform, District line (platform 1) | 1.76 | 0.90 | 0.0 | 0 |
| Hammersmith (District and Piccadilly lines): Westbound platform, Piccadilly line (platform 2) | 1.76 | 0.90 | 0.0 | 0 |
| Hammersmith (District and Piccadilly lines): Eastbound platform, Piccadilly line (platform 3) | 1.76 | 0.90 | 0.0 | 0 |
| Hammersmith (District and Piccadilly lines): Eastbound platform, District line (platform 4) | 1.76 | 0.90 | 0.0 | 0 |
| Turnham Green: Westbound platform, District line (platform 1) | 12.31 | 10.90 | 0.0 | 0 |
| Turnham Green: Westbound platform, Piccadilly line (platform 2) | 12.31 | 10.90 | 0.0 | 0 |
| Turnham Green: Eastbound platform, Piccadilly line (platform 3) | 12.31 | 10.90 | 0.0 | 0 |
| Turnham Green: Eastbound platform, District line (platform 4) | 12.31 | 10.90 | 0.0 | 0 |

## Main changes

These notes compare the new geometry with revision 180 of the earlier model, a local copy. They were not checked against the published version.

- **South Kensington:** the two deep platforms had their levels reversed. The eastbound platform is now the upper one. The entrance arcade, stairs and escalators are modelled, and the sub-surface platforms stand between retaining walls.
- **Knightsbridge:** the eastbound and westbound platforms are exchanged, and both now lie between the tracks. The route from the platforms to exit D is modelled, with cross passages, stairs, escalators and the circular ticket hall. The platform walls are metal panels in place of tiles.
- **Hyde Park Corner:** both platforms are at the same level and lie between the tracks. The hall, escalators, underground ticket hall and street exit are modelled.
- **Gloucester Road:** the eastbound and westbound deep platforms are exchanged and now lie between the tracks. The sub-surface platforms are covered by a deck. Street level changes from 7.14 m to 7.40 m, so the last stairs lead up from the footbridge to the street.
- **Earl's Court:** the exit route runs from the platform stairs through the concourse and the ticket gates to the street, and no longer passes through neighbouring buildings. A gabled train shed, three footbridges, two lifts and the street front are modelled.
- **Barons Court:** the tracks are spaced at mapped distances. The station building, rear landing and canopies follow the listed building record.
- **Hammersmith:** a glazed vault replaces the flat canopies, and the tracks are covered at both ends. The concourse, passage and street share one level.
- **Turnham Green:** the footbridge is removed. Stairs lead down from each island to a passage below the tracks and the station building. The canopies are pitched, and the north side is a grass bank.

## Effect on other data

Trains and passengers that follow the earlier paths do not fit these platforms where the level, side or position changed.
