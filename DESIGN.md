# Dammo Design System

## 1. Source

- Figma file: `SK77HEOX8kewnIqbRqNnXs`
- Source page node: `5504:2`
- Implemented frames: `유저 아이디 검색` (`5504:3`), `롤 챔피언 추천` (`5504:55`), `챔피언 상세` (`5504:239`)
- Visual target: dark League-of-Legends companion dashboard with pixel-wordmark accent and compact card surfaces.

## 2. Color Tokens

- `--bg`: `#322f34`
- `--rail`: `#222222`
- `--panel`: `#3c3c3c`
- `--input`: `#38303b`
- `--track`: `#29272a`
- `--accent`: `#8e57ca`
- `--accent-deep`: `#8355cf`
- `--muted`: `#888888`
- `--soft`: `#bba3c5`
- `--text`: `#ffffff`
- `--gold`: `#d3be7f`
- `--green`: `#5effa9`
- `--blue`: `#5e81ff`
- `--yellow`: `#ffc95e`

## 3. Typography

- Body: Pretendard or system Korean sans-serif.
- Brand text: DungGeunMo-like pixel fallback using `monospace`.
- Scale: 14, 16, 20, 24, 28, 32, 48.
- Headings are bold and high-contrast; captions use muted lavender or gray.

## 4. Components

- `SideRail`: fixed left navigation rail. The logo and home icon open search. The helmet icon opens recommendations.
- `SearchPill`: rounded Riot ID search bar with purple stroke, search icon, muted query text, and pixel brand submit.
- `Panel`: flat dark analytics card.
- `ChampionIcon`: fixed square champion image with lavender border.
- `ChampionCard`: clickable champion recommendation card. Opens champion detail.
- `ChampionCarousel`: compact four-icon champion strip with previous/next arrows and three state dots. The active dot uses `--accent`.
- `DetailInfoPanel`: item/build panel using Data Dragon item icons.
- `LaneIcon`: compact local SVG position icon for TOP/JG/MID/BOT/SUP with the Korean label below, used in lane analysis and detail role tabs.
- `RunePanel`: OP.GG/Blitz-style rune board with separate primary, secondary, and shard groups. It shows all available rune slots in muted gray and highlights the selected 4 primary runes, 2 secondary runes, and shard choices with the purple accent ring.
- `MobileLayout`: under `960px`, the desktop canvas becomes a natural single-column app layout. The side rail converts to a fixed bottom navigation bar, recommendation panels/cards stack vertically, lane rows keep their percent labels inside the panel, and champion detail panels/runes/items/skills flow in readable sections.

## 5. Behavior

- No top header selector.
- Home sidebar action shows `유저 아이디 검색`.
- Searching a Riot ID shows the user's profile area and `롤 챔피언 추천`.
- Clicking a champion profile/card opens `챔피언 상세`.
- Recommendation and season-most strips page through three carousel states with arrow buttons; the active purple dot tracks the current page.
- Recommendation and season-most strips use short transform/opacity carousel transitions. Champion win-rate bars animate from 0 to their final value when the recommendation cards render, with reduced-motion users receiving a static state.
- Riot ID search uses Riot recent matches when the local proxy has `RIOT_API_KEY`; recommendations weigh recent champions and recent lanes, then apply a stable account-specific shuffle.
- Champion detail omits lore/character description and focuses on OP.GG-style high-pick-rate summoner spell icons, champion Q/W/E/R skill icons, lane, rune icons, and build sections: starter, recommended, core, boots, and item build rows.
- Champion recommendation tier labels are fixed per champion preset from OP.GG-style tier buckets, not account-specific recommendation randomness.
- Data Dragon supplies champion, item, spell, profile-icon, and static image data without an API key; CommunityDragon is used when Data Dragon times out.
- File mode uses local fallback images for champion portraits, LoL summoner spells, champion Q/W/E/R skills, current item icons, lanes, and runes so the detail screen never renders blank image slots while external CDNs are unavailable.
- Mobile uses the same content and controls as desktop, with compact card spacing, smaller champion/lane icons, wrapped item rows, and bottom padding so the fixed navigation never covers the last panel.
- `server.js` is a local Riot API proxy for key-protected account/rank/match data.

## 6. Riot API Notes

- Riot ID lookup should use `gameName#tagLine`, not old summoner-name-only lookup.
- Account lookup uses Account-V1 by Riot ID.
- Summoner profile uses Summoner-V4 by PUUID.
- Rank, recent champions, and recent lanes are fetched by PUUID when `RIOT_API_KEY` is set.
- Without `RIOT_API_KEY`, the UI falls back to sample summoner info while still using live Data Dragon champion data.
