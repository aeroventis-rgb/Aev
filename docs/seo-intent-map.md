# SEO intent map

This note maps one main page to each search intent already covered by the site. It is based on the published route structure, not on Search Console. No redirect in this document is applied in code.

Locales: each path below exists under `/fr`, `/en` and `/ar` unless noted.

## Main page per intent

| Intent | Main page | Supporting pages |
| --- | --- | --- |
| Air conditioning, general | `/climatisation` | `/climatisation-casablanca`, `/climatisation-rabat`, `/climatisation-marrakech`, `/climatisation-mohammedia`, `/climatisation-bouskoura`, `/climatisation-tamaris`, `/climatisation-zenata` |
| Air conditioning in Casablanca | `/climatisation-casablanca` | `/climatisation`, `/climatisation-gainable-casablanca`, `/entretien-climatisation-casablanca` |
| Ducted air conditioning | `/climatisation-gainable` | `/climatisation-gainable-casablanca` |
| VRF / DRV | `/climatisation-vrf` | `/climatisation` |
| Cassette | `/climatisation-cassette` | `/climatisation` |
| Maintenance | `/entretien-climatisation-casablanca` | `/contrat-entretien` |
| Maintenance contract | `/contrat-entretien` | `/entretien-climatisation-casablanca` |
| Ventilation | `/ventilation` | `/ventilation-casablanca`, `/ventilation-rabat`, `/ventilation-marrakech`, `/ventilation-mohammedia`, `/ventilation-bouskoura`, `/ventilation-tamaris`, `/ventilation-zenata` |
| Air extraction | `/extraction` | `/ventilation` |
| Smoke control | `/desenfumage` | `/ventilation` |
| Plumbing | `/plomberie` | `/plomberie-casablanca`, `/plomberie-rabat`, `/plomberie-marrakech`, `/plomberie-mohammedia`, `/plomberie-bouskoura`, `/plomberie-tamaris`, `/plomberie-zenata` |
| Commercial refrigeration | `/froid-commercial` | `/climatisation` |
| Air-to-water heat pump | `/pompe-a-chaleur-air-eau` | `/climatisation` |
| Underfloor heating | `/chauffage-au-sol` | `/pompe-a-chaleur-air-eau` |
| Hammam | `/hammam-beldi` | `/plomberie` |
| Air treatment | `/traitement-air` | `/ventilation` |
| Projects | `/realisations` | homepage `#realisations` |
| Quote | `/contact` | `/estimateur` |
| Company | `/qui-sommes-nous` | `/zone-intervention` |

## Proposed canonicals

Keep the self-canonical already emitted for each published URL. The main page of an intent should stay the canonical for that intent. City pages stay canonical for their own city intent.

## Proposed redirects, not applied

These are proposals only. Do not treat them as live rules.

| From | To | Why |
| --- | --- | --- |
| `/plombier-casablanca` | `/plomberie-casablanca` | Already redirected in middleware (308). Same intent. |
| `/plombier-rabat` | `/plomberie-rabat` | Already redirected in middleware (308). Same intent. |
| `/plombier-marrakech` | `/plomberie-marrakech` | Already redirected in middleware (308). Same intent. |
| `/climatisation` when the query is clearly “Casablanca” | keep both, do not redirect | The hub and the Casablanca page answer different intents. Review Search Console before any change. |
| `/climatisation-gainable-casablanca` | keep, do not redirect to `/climatisation-gainable` | City intent is distinct from the national ducted page. |
| Homepage `#realisations` | `/realisations` as the indexable URL | The new page is the crawlable projects URL. The homepage section can stay as an in-page anchor. |

Search Console (`sc-domain:aeroventis.ma`) should be checked before any of the “do not redirect” rows is changed. This pull request does not add redirects.

## Remaining blog overlaps, no redirect applied

Blog articles stay guides. Each published article now links to the matching service page with a descriptive anchor. These titles still sit close to a master intent and should be reviewed in Search Console before any redirect:

| Blog URL | Nearby master page | Why it stays |
| --- | --- | --- |
| `/blog/climatisation-gainable-appartement-casablanca` | `/climatisation-gainable-casablanca` | Apartment guide, not the city ducted service page. |
| `/blog/climatisation-gainable-villa-marrakech` | `/climatisation-gainable` | Villa guide. No Marrakech ducted master page exists. |
| `/blog/depannage-climatisation-rabat` | `/climatisation-rabat` | Repair guide, while the master page is installation in Rabat. |
| `/blog/entretien-climatisation-hiver-bouskoura` | `/entretien-climatisation-casablanca` | Seasonal maintenance guide. The master maintenance page is Casablanca. |
| `/blog/ventilation-riad-marrakech` | `/ventilation-marrakech` | Riad guide, not the city ventilation service page. |
| `/blog/prix-installation-climatisation-casablanca` | `/climatisation-casablanca` | Price guide. The file is still a draft while a placeholder remains. |

Candidate redirects, not applied: none of these guides should 301 to the master page unless Search Console shows the article ranking for the service query and the owner approves.
