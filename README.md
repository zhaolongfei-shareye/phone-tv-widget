# phone·tv widget

Tonight's TV schedule on any website, in one line of HTML.

Live preview and copy-paste generator: https://phone-tv.com/widget

```html
<script src="https://phone-tv.com/embed/widget.js" data-net="CBS" data-n="8"></script>
```

| attribute | meaning |
| --- | --- |
| `data-net` | channel name (ABC, CBS, NBC, Fox, ESPN, CNN, …). Omit to mix all channels |
| `data-n` | number of listings, 1–25, default 8 |

## Why script injection instead of an iframe

- iframes don't pass link equity to the source site — for a small site, embeds are the only realistic backlink channel, so the trade is explicit and documented rather than hidden;
- iframe widgets break inside narrow blog layouts and need resizing hacks; a DOM node flows with the host page;
- the loader renders exclusively via `createElement` / `textContent` — no `innerHTML` anywhere — so even a compromised JSON API cannot inject markup into your page.

## How it works

1. Fetches `https://phone-tv.com/embed/data?net=<channel>&n=<count>` — served with `access-control-allow-origin: *` and a 6-hour edge cache, so your page views never hit origin directly.
2. Builds a dark schedule card; every programme links to its page on phone-tv.com.
3. Underlying data: [TVmaze](https://www.tvmaze.com/) (CC BY-SA 4.0).

The whole loader is ~2.4 KB of vanilla JS, zero dependencies, no build step — the file in this repo (`widget.js`) is exactly what production serves.

## Self-hosting

Copy `widget.js` to your own host and point it at the JSON endpoint (or your own mirror). MIT licensed — a visible credit link to https://phone-tv.com is what keeps this free.

## Links

- Widget generator & preview: https://phone-tv.com/widget
- Full TV guide: https://phone-tv.com
- Live catalog statistics: https://phone-tv.com/tv-stats
- Plain-text version for scripts and AI assistants: https://phone-tv.com/widget.md
