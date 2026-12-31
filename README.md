# NetToolkit

A phone-first network toolkit for IT support work: a subnet calculator, VLSM planner, DHCP scope calculator, port lookup, Windows error codes, troubleshooting steps, a command reference, guides, checklists and practice quizzes. The interface is Arabic and right-to-left; technical terms stay in English. Every calculation runs in the browser. There is no account, no backend and no data leaves the device.

Live: https://ahmedomar1907.github.io/net-toolkit/ (also at https://nettoolkit.surge.sh)

## What is in it

**Tools (14)**

- Subnet calculator — network address, broadcast, usable range, host count, binary breakdown, shareable result link
- VLSM planner — split one network into differently sized blocks without wasting addresses
- DHCP scope calculator — how many leases a range yields after exclusions
- IP and binary converter — address in binary and hex, network and host bits
- Base converter — binary, octal, decimal, hex
- Unit converter — storage and throughput, decimal and binary kept apart
- File transfer time — file size and line speed to a duration
- Password generator — length and character options, generated on the device
- Port lookup — search by number or service name
- JSON formatter — format and validate with a readable error
- XML formatter — indentation and tag balance
- Hash generator — SHA-1, SHA-256, SHA-384, SHA-512
- URL encoder/decoder
- Unix timestamp converter

**Training**

- Networking quizzes with an explanation after every answer, plus a timed interview mode with a score history

**Reference**

- Windows and browser error codes with a fix for each
- Command reference with an Arabic explanation and a ready-to-copy command
- Troubleshooting flows — pick the symptom, get ordered checks with the commands
- Checklists that stay ticked on the device
- Arabic guides for common support faults, each with an estimate of how long the read takes
- MAC vendor lookup by address prefix
- Cable pinout, T568A and T568B, drawn in colour
- Wi-Fi channels on 2.4 and 5 GHz, and where they overlap
- IPv6 reference: how an address reads, the ranges that matter, first checks on an IPv6 network
- Official download links for operating systems, printer and scanner drivers, and tools

VLSM and DHCP plans print on one clean sheet: the print stylesheet drops the header, the tabs and every button, and prints the plan on white.

## Stack

- React 18 with Vite
- React Router (HashRouter, so the build works on any static host without server rules)
- Plain CSS in one file, with design tokens at the top and a light and dark theme
- No UI framework, no icon font: icons and illustrations are inline SVG drawn in `src/icons.js` and `src/art.jsx`
- Service worker for offline use and installability (`public/sw.js`)

## File layout

```
index.html              entry document
public/                 static files: icons, photo, CV, service worker, manifest
src/
  main.jsx              mounts the app
  App.jsx               shell: header, nav, breadcrumb, routes, footer
  sections.js           the site index: every tool, its one-line description, the three sections
  ui.jsx                shared pieces: field, card, result table, copy button, error box, toast
  icons.js / icons.jsx  inline SVG marks, one per tool and per section
  art.jsx               hero network drawing, empty-state art, 404 art, page backdrop
  bidi.jsx              isolates Latin tokens inside Arabic text so direction never flips
  search.js             the search index built from tools, guides, codes, ports and links
  search-palette.jsx    Ctrl+K / "/" search dialog
  pages/                one file per page
  lib/                  the calculations, with no UI: subnet, vlsm, dhcp, binary, units, transfer, password, favorites, persist, meta
  data/                 content: error codes, commands, quiz questions, guides, links
  style.css             the whole stylesheet
```

The split matters: `lib/` holds the arithmetic, `pages/` holds the screen, `data/` holds the content. A new tool is a page plus a function in `lib/`; new content is a `data/` entry and nothing else changes.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # writes dist/
npm run preview    # serves the built site
```

The build is a single hashed JS file and a single CSS file, plus the static files in `public/`. `postbuild` writes `200.html`, `404.html` and `.nojekyll` so the same `dist/` works on Surge and on GitHub Pages.

To build for a repository subpath (GitHub Pages project site):

```bash
BASE_PATH=/net-toolkit/ OUT_DIR=dist-flat ASSETS_DIR= npm run build
```

## How the subnet maths works

`src/lib/subnet.js` is the whole calculation:

1. Turn the prefix into a mask (`/26` → `255.255.255.192`).
2. Block size = 256 − the interesting mask octet.
3. The network address is the start of the block that contains the address.
4. Broadcast is the last address in that block.
5. Usable range is network + 1 to broadcast − 1; host count is the block size minus two.

VLSM and the DHCP calculator build on the same function, so the three tools can never disagree.

## Notes

- Inputs are saved in `localStorage` per tool, and each tool has its own clear button.
- Latin tokens inside Arabic text are wrapped in an isolate (`unicode-bidi: isolate; direction: ltr`) so `192.168.1.0/24` never renders as `24/`.
- All motion is disabled under `prefers-reduced-motion: reduce`.
- Every deploy bumps the `CACHE` constant in `public/sw.js`, otherwise returning visitors keep the previous build.
