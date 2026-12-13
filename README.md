<p align="center">
  <img src="docs/media/hero.webp" width="100%" alt="Domain // Picker: the Ringmast4r top hat turns inside a ring of fifteen domain endings. A lime frame steps from one ending to the next, and each takes its mark as the frame lands: lime for available, red and struck through for taken.">
</p>

<p align="center"><b>RINGMAST4R</b>&nbsp;&nbsp;·&nbsp;&nbsp;ONE HTML FILE&nbsp;&nbsp;·&nbsp;&nbsp;422 REGISTRAR ENDINGS&nbsp;&nbsp;·&nbsp;&nbsp;1,435 TLDS IN THE IANA ROOT</p>

<p align="center">
<a href="#-what_it_does"><img src="https://img.shields.io/badge/Registrar_list-422_endings-AEEA00?style=for-the-badge&labelColor=000000" alt="Registrar list: 422 endings"></a>
<a href="#-what_it_does"><img src="https://img.shields.io/badge/IANA_root-1%2C435_TLDs-AEEA00?style=for-the-badge&labelColor=000000" alt="IANA root: 1,435 TLDs"></a>
<a href="#-what_it_does"><img src="https://img.shields.io/badge/IDN-151_in_their_own_script-000000?style=for-the-badge&labelColor=000000" alt="151 internationalised TLDs in their own script"></a>
<a href="#-the_root_list"><img src="https://img.shields.io/badge/Root_zone_list-2026112402-000000?style=for-the-badge&labelColor=000000" alt="IANA root zone list version 2026112402"></a>
<a href="#-tech_stack---full"><img src="https://img.shields.io/badge/Build-one_HTML_file_%C2%B7_0_dependencies-000000?style=for-the-badge&labelColor=000000" alt="One HTML file, no dependencies"></a>
<a href="#-good_to_know"><img src="https://img.shields.io/badge/Code-MIT-000000?style=for-the-badge&labelColor=000000" alt="The code is under the MIT licence"></a>
</p>

<br>

## `> what_is_this`

```text
you@lab:~$ cat domain-picker.txt

  NAME:      Domain // Picker
  DOES:      writes one name in front of every domain ending, so you can mark
             each one available or taken, price it, and narrow the list down
             to the few worth buying
  LISTS:     the 422 endings a registrar sells, or all 1,435 TLDs in the IANA
             root zone, the 151 internationalised ones in their own script
  KEEPS:     your browser's localStorage (one sheet per name); a CSV and a
             JSON backup when you ask
  RUNS:      open index.html in a browser; nothing to install
  STATUS:    [ IANA root zone list 2026112402, November 25, 2026 ]
```

A worksheet for deciding which domains to buy. Type the name once and it stands in front of every ending; work down the list, check each one at the registrar, and record what you found: available, taken, and the price. Filter to the available ones, sort by price, and the shortlist is on the screen. Every name you try keeps its own sheet.

It is a worksheet, not a checker. The page never asks anyone whether a domain is free and sends nothing anywhere: each row has a link that opens that exact name in a registrar's search, and the marks are yours.

`HTML` `CSS` `JavaScript` `DNS` `Domains` `TLD` `gTLD` `ccTLD` `IDN` [`IANA root zone`](https://www.iana.org/domains/root/db) `Worksheet` - one name written in front of every domain ending, marked available, taken or priced as you go, in a single HTML file.

<br>

## `> screens`

<p align="center"><img src="docs/media/demo.webp" width="100%" alt="Domain // Picker in use: the name quillmoth typed in and written in front of all 422 endings, its saved sheet coming back, one row marked taken and another marked available and priced by hand, the list narrowed by typing co, the available endings sorted by price, the switch to all 1,435 TLDs in the IANA root, the internationalised ones in their own script, a click that copies a domain, and back to the registrar list"></p>

A real session on the page, December 11, 2026, recorded from this repository's own `index.html` by [`tools/readme/capture_screens.py`](tools/readme/capture_screens.py). The name **quillmoth** is made up and so is its sheet: the marks and prices in every picture here were typed for the pictures. They are not lookups and say nothing about any real domain or any registrar's prices.

<br>

## `> what_it_does`

<p align="center"><img src="docs/media/tile-walk.webp" width="100%" alt="One name, every ending: the worksheet with quillmoth written in front of the 422 endings on the registrar list, some marked and priced"></p>
<p align="center"><img src="docs/media/tile-mark.webp" width="100%" alt="Available, taken, priced: rows marked available in bold with a price, rows marked taken struck through and greyed"></p>
<p align="center"><img src="docs/media/tile-shortlist.webp" width="100%" alt="Down to the shortlist: the available endings only, sorted by price, cheapest first"></p>
<p align="center"><img src="docs/media/tile-second.webp" width="100%" alt="Second-level endings count: the 32 second-level endings on the registrar list, such as .bc.ca, .co.nz, .co.uk and .com.ai"></p>
<p align="center"><img src="docs/media/tile-root.webp" width="100%" alt="All 1,435 in the IANA root: the root view with its note on the root zone list version, country codes, internationalised and special-use names"></p>
<p align="center"><img src="docs/media/tile-idn.webp" width="100%" alt="151 in their own script: internationalised endings in Devanagari, Japanese, Chinese, Kannada and Korean, each with its xn-- form beside"></p>
<p align="center"><img src="docs/media/tile-kinds.webp" width="100%" alt="Seven kinds, twelve filters: 738 new, 366 brand, 14 sponsored and 7 legacy generic TLDs, 1 infrastructure TLD, 248 country codes and 61 internationalised country codes"></p>
<p align="center"><img src="docs/media/tile-check.webp" width="100%" alt="Copy it, or check it at the registrar: a row clicked and the note that quillmoth.app was copied, with a check link on every row"></p>
<p align="center"><img src="docs/media/tile-csv.webp" width="100%" alt="A CSV for the name on screen: the first rows of the two CSV files the page writes, the root one with Unicode columns"></p>
<p align="center"><img src="docs/media/tile-backup.webp" width="100%" alt="Kept in the browser, backed up as JSON: the start of the backup file and the localStorage key domainPicker.v1"></p>
<p align="center"><img src="docs/media/tile-onefile.webp" width="100%" alt="One file, nothing to build: index.html with no libraries, no build step and no requests to any other address"></p>

<br>

## `> use_it`

Download [`index.html`](index.html) and open it in a browser. That is the whole installation.

| Do this | And this happens |
|:--|:--|
| Type a name in the first box | It is written in front of every ending in the list. Letters, digits and hyphens are kept, everything else is dropped |
| Click **Avail** or **Taken** on a row | The row takes the mark. Click the same button again to clear it |
| Type in a row's price box | The price is kept as typed |
| Click a domain | It is copied. In the root view the xn-- form beside an internationalised ending can be clicked and copied too |
| Click **check** | That exact name opens in a Porkbun search in a new tab |
| Type in **filter tlds** | Only endings that contain what you typed stay (a leading dot is ignored) |
| **All / Unchecked / Avail / Taken / Priced** | Show only rows in that state |
| **gTLD / ccTLD / 2nd-level** | Switch each type of the registrar list on or off |
| **All TLDs (IANA root)** | Trade the registrar list for all 1,435 root TLDs; a menu of twelve kind filters replaces the three type switches |
| **Sort** | A to Z, by price (cheapest first, unpriced last), or by status (available, unchecked, taken) |
| **CSV** | Download the sheet for the name on screen |
| **Export / Import** | Download every sheet as one JSON backup, or put a backup back (it replaces everything, after asking) |

Opened from a disk, the sheets live in that browser profile only. Export now and then: clearing the browser's site data clears them.

<br>

## `> architecture`

```mermaid
%%{init: {'theme': 'dark'}}%%
flowchart LR
  subgraph SRC["Sources"]
    REG["A registrar's offering list<br>422 endings, kept by hand"]
    IANA["IANA root zone list<br>tlds-alpha-by-domain.txt"]
    FACTS["IANA and ICANN TLD data<br>kind, Unicode form, retired"]
  end
  GEN["Generator<br>checks, then writes the block"]
  subgraph PAGE["index.html"]
    TLDS["const TLDS<br>422"]
    ROOT["const ROOT_TLDS<br>1,435"]
    UI["Worksheet<br>name, filters, sort, marks"]
  end
  LS[("localStorage<br>domainPicker.v1")]
  CSV["CSV for the name on screen"]
  BAK["JSON backup of every sheet"]
  PB["Registrar search<br>new tab, only on a click"]
  REG --> TLDS
  IANA --> GEN
  FACTS --> GEN
  GEN --> ROOT
  TLDS --> UI
  ROOT --> UI
  UI <--> LS
  UI --> CSV
  UI --> BAK
  BAK -->|Import| UI
  UI -.-> PB
```

1. **Two lists live inside the page.** `TLDS` is one registrar's offering list, 422 endings kept by hand: 376 generic, 14 country code and 32 second-level ones (`co.uk`, `com.ai`, `bc.ca`). `ROOT_TLDS` is every TLD in the IANA root zone, 1,435 rows of `[A-label, U-label, kind, country, retired]`, written by a generator between two markers.
2. **A name is typed.** The page lower-cases it, keeps letters, digits and hyphens, and draws one row for each ending of the list in view: the domain, its type, the Avail and Taken buttons, a price box and a check link.
3. **A mark is a small record.** `{ s: "a" | "t" | "", p: "<price as typed>" }`, stored under the name and the ending. A row with neither is removed from the store. Root rows are stored under the A-label (`xn--...`), so a mark on an ending that is in both lists (390 are) shows in both.
4. **Every change is saved at once** to `localStorage`, along with the last name used. Names that have a sheet are offered again from the name box.
5. **Out of the page** go a CSV for the name on screen, a JSON backup of every sheet, and, only when a check link is clicked, a new tab at the registrar's search. Nothing else leaves: no lookups, no analytics, no fonts or scripts from other addresses.

<br>

## `> tech_stack --full`

| Layer | What it is here | Notes |
|:--|:--|:--|
| **Page** | One HTML5 file, [`index.html`](index.html), 60,225 bytes | Markup, styles, both lists and the script in one file. No framework, no bundler, no build step |
| **Style** | Plain CSS in one `<style>` block | Black on white, or light grey on a dark grey ground (`#131313`); square corners, the computer's own fonts (the system face; the system monospace for domains). The page follows the computer's light or dark setting until the half-circle button picks one, and the pick is kept. One breakpoint at 760 px |
| **Script** | Plain JavaScript, `"use strict"`, about 350 lines after the lists | No modules, no libraries. Rows are drawn as one HTML string per render; clicks and typing are handled on the table body |
| **Data in the page** | `TLDS` (422, by hand), `ROOT_TLDS` + `ROOT_META` (1,435, generated) | The generated block sits between `/* IANA-ROOT:BEGIN` and `/* IANA-ROOT:END */` and is not edited by hand |
| **State** | The browser's `localStorage`, key `domainPicker.v1` | One sheet per name. From a `file://` page, Chrome keeps a separate store for each browser profile, which is why Export and Import exist. A light or dark pick is kept beside it, under `domainPicker.theme` |
| **Files out** | CSV and JSON, built in the page and handed to the browser as a download | Root CSV: UTF-8 with a byte-order mark and two Unicode columns. Import reads a backup with `FileReader` and asks before replacing |
| **Clipboard** | `navigator.clipboard.writeText` on a click on a domain | A small note at the bottom right says what was copied |
| **Outside services** | None while the page is used | The check link is `https://porkbun.com/checkout/search?q=<domain>`, opened in a new tab on a click. While the pictures for this README were taken every request to another address was refused and counted: there were none |
| **Backend, API, database, sign-in** | None | There is no server side |
| **Pictures** | [three.js](https://threejs.org/) r180, [Playwright](https://playwright.dev/python/) 1.60, Pillow 13, NumPy 2.4, on Python 3.13 | [`tools/readme/`](tools/readme): the moving picture, the tiles and the film, all drawn offline from files in this repository |

**Files worth opening**

| File | What is in it |
|:--|:--|
| [`index.html`](index.html) | The tool. The registrar list comes first, the generated root block follows, and the logic starts at `const KEY = "domainPicker.v1"` |
| [`favicon.svg`](favicon.svg) | The tab icon: a magnifier over a dot |
| [`tools/readme/capture_screens.py`](tools/readme/capture_screens.py) | Opens the page with a made-up sheet, photographs it, films one session and saves the files the page's own buttons write |
| [`tools/readme/data/`](tools/readme/data) | Those files, and the counts the page reported, as the tiles show them |

**How it is built and checked.** There is nothing to build: the file that is edited is the file that is served. The root block is written by a generator that reads IANA's list and refuses to write unless every root TLD has its facts and every `xn--` name decodes to the Unicode form given for it. A headless test (Node, no browser) then runs the page through 133 checks: the registrar view, every kind filter, the CSV, the backup and import, copying, moving sheets saved under an earlier storage key, and the light and dark switch. All 133 passed on December 13, 2026. The generator and the test are kept with the author's other copies of the page and are not in this repository.

<br>

## `> data_model`

**In the browser** (`localStorage`, key `domainPicker.v1`):

```json
{
  "names": {
    "quillmoth": {
      "academy":    { "s": "a", "p": "28.00" },
      "com":        { "s": "t", "p": "" },
      "xn--fiqs8s": { "s": "a", "p": "18.00" }
    }
  },
  "last": "quillmoth"
}
```

`s` is `a` (available), `t` (taken) or empty; `p` is the price exactly as typed. An ending with neither is not stored. The JSON backup is this same object. The page had another name once: sheets saved under its old key are moved to this one the first time the page opens. A light or dark pick is one word under its own key, `domainPicker.theme`, and is not part of the backup.

**CSV, registrar list** (`domain-picker-<name>.csv`): `domain,tld,type,status,price`, one row for each of the 422 endings, type `gTLD`, `ccTLD` or `2LD`, status `available`, `taken` or empty.

**CSV, root view** (`domain-picker-<name>-iana-root.csv`): the same five columns plus `domain_unicode,tld_unicode`, one row for each of the 1,435 TLDs, type such as `new gTLD`, `brand gTLD` or `IDN ccTLD (CN)`, UTF-8 with a byte-order mark.

<br>

## `> the_root_list`

The root view holds IANA's root zone list, version 2026112402 (November 25, 2026), read on November 26, 2026:

| Kind | TLDs |
|:--|--:|
| New generic | 738 |
| Brand generic | 366 |
| Country code, ASCII | 248 |
| Country code, internationalised | 61 |
| Sponsored generic | 14 |
| Legacy generic | 7 |
| Infrastructure (`.arpa`) | 1 |
| **All** | **1,435** |

151 are internationalised (the 61 country codes above and 90 generic ones). Seven still in the list are flagged retired in the IANA and ICANN data. The page's own note counts 309 country code and 1,126 generic; that 1,126 includes `.arpa`. The eight special-use names (`.alt` `.example` `.internal` `.invalid` `.local` `.localhost` `.onion` `.test`) are named in the note and are not rows, because they can never be registered.

The list moves. IANA publishes the current one at [data.iana.org/TLD/tlds-alpha-by-domain.txt](https://data.iana.org/TLD/tlds-alpha-by-domain.txt); a newer TLD than the version above is not in the page until the block is written again.

<br>

## `> readme_pictures`

```powershell
cd tools\readme
py -3.13 -B capture_screens.py                    # the page photographed and filmed; data\facts.json, data\sample*
py -3.13 -B capture_tiles.py                      # 11 tiles and the foot strip
py -3.13 -B render_hero.py --stills 0 0.25 0.5    # look at the stills first
py -3.13 -B render_hero.py --frames 120           # hero.webp (add --cpu to draw in software at the lowest priority)
```

Everything is drawn from this repository's own files through Playwright request routing: no local server, and every other address is refused. Stills and frames go to the system's temporary folder; only the finished pictures are written here.

<br>

## `> good_to_know`

- **Nothing is looked up.** A mark says what you found when you checked, on the day you checked. Availability and prices change; check again before you buy.
- **The registrar list is one registrar's list.** It was copied in by hand from one registrar's offering. Other registrars sell other endings, and this list will age.
- **The check link goes to Porkbun's search.** Nothing is sent until you click it, and then only the name on that row. Change the address in `rowHTML` to check somewhere else. This project is not connected with Porkbun, IANA or ICANN.
- **Licences.** The page and the scripts are under the [MIT licence](LICENSE). The pictures are not: see [`docs/media/LICENSE.txt`](docs/media/LICENSE.txt) and [`tools/readme/LICENSE.txt`](tools/readme/LICENSE.txt). three.js and the two typefaces in `tools/readme/vendor` come with their own licences, next to them. The list of top-level domains is a list of facts published by IANA.

<br>

## `> related_projects`

| | |
|:--|:--|
| [**Ringmast4r**](https://github.com/Ringmast4r) | The rest of the workshop |

<p align="center"><img src="docs/media/foot.webp" width="100%" alt="Domain // Picker · Ringmast4r · one name, every ending"></p>
