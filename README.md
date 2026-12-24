# Encore: A music streaming app where the player is a record drawn from the song

Eleven screens for a complete music streaming app: a welcome that picks your taste from floating artist bubbles, a home with mixes made for you, a now playing screen where the player is a record whose grooves are drawn from the song (grab it to scratch through the track), word-by-word synced lyrics, a queue you drag into order and swipe songs out of, search with instant results, album and artist pages with collapsing headers, a library that switches between grid and list, a listen-together session with votes and reactions, and a Go Premium upgrade flow with a welcome. Real photography for artists and covers (Unsplash demo photos, replaceable through one photos option), dark and light, zero dependencies, in React, Vue and plain HTML.

Live demos of every component, with a colour picker: **[motionmart.store/p/encore](https://motionmart.store/p/encore)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Screens

| Screen | What it does |
|---|---|
| [Welcome](https://motionmart.store/p/encore/encore-welcome) | Pick the artists you love: real portraits float as bubbles that push each other aside, the ones you tap grow and pull similar artists in, and the Continue button fills as your taste takes shape. |
| [Home](https://motionmart.store/p/encore/encore-home) | A greeting that follows the time of day, quick picks, mixes made for you whose covers breathe with the beat, recently played and new releases, with a mini player that keeps time. |
| [Now playing](https://motionmart.store/p/encore/encore-player) | The player is a record whose grooves are drawn from the song itself: it turns at 33⅓, the tonearm tracks inward, you grab it to scratch through the song, and skipping slides the record out and drops the next one in. |
| [Lyrics](https://motionmart.store/p/encore/encore-lyrics) | Full-screen lyrics on the album colour: the line being sung fills word by word in time, the page breathes on the beat, and tapping any line jumps the song there. |
| [Queue](https://motionmart.store/p/encore/encore-queue) | Up next as a stack you can hold and drag into a new order, swipe a song away (with undo), and an autoplay shelf of similar songs that slides in when the queue runs low. |
| [Search](https://motionmart.store/p/encore/encore-search) | Genre tiles built from real photos that tilt toward your finger, a search field that answers as you type with a top result, songs, artists and albums, and recent searches you can clear. |
| [Album](https://motionmart.store/p/encore/encore-album) | The cover shrinks into the top bar as you scroll, the play button docks beside the title, the playing song shows live EQ bars and the whole page takes the cover colour. |
| [Artist](https://motionmart.store/p/encore/encore-artist) | A full-bleed portrait with parallax, monthly listeners that roll, a follow button that fills, popular songs with play counts, the discography on a shelf and tour dates you can save. |
| [Library](https://motionmart.store/p/encore/encore-library) | Your playlists, albums and artists: filter chips, a grid and list switch where every item glides to its new place, sorting that reorders in place and downloads with progress rings. |
| [Listen together](https://motionmart.store/p/encore/encore-jam) | A shared record with friends around it: everyone adds songs, the next one is picked by votes, reactions float up from the person who sent them and a join link invites more. |
| [Go Premium](https://motionmart.store/p/encore/encore-upgrade) | An upgrade flow where the plan you choose changes the record on screen, plan amounts roll between monthly and yearly, and paying turns the record into the welcome: the perks unlock one by one. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/encore-welcome.json
```

## Colour

The default accent is `#ff3b4e`. Set `--encore-accent` (and `--encore-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --encore-accent: #8b5cff;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Encore is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
