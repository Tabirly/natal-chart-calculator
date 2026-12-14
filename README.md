<div align="center">

# Natal Chart Calculator

**Birth chart, rising sign and transit calculator. One script tag, no server, no API key.**

[![License](https://img.shields.io/badge/License-MIT-2ea44f)](LICENSE) ![Languages](https://img.shields.io/badge/Languages-TR%20%7C%20EN-8b5cf6) ![TypeScript](https://img.shields.io/badge/TypeScript-React-3178c6) ![API key](https://img.shields.io/badge/API%20key-not%20needed-0ea5e9)

### [Live demo](https://tabirly.com/en/astrology/natal-chart-calculator/) &nbsp;·&nbsp; [Download ZIP](https://github.com/Tabirly/natal-chart-calculator/archive/refs/heads/main.zip)

**English** · [Türkçe](README.tr.md)

<img src="screenshots/en.png" alt="Natal Chart Calculator - Screenshot" width="860">

</div>

---

A complete natal chart tool you can add to any page. All astronomy is calculated in the visitor's browser.

## Features

| | |
|---|---|
| **Bodies** | Sun, Moon, Mercury to Pluto, mean North Node, retrograde status |
| **Angles** | Ascendant (rising sign) and Midheaven |
| **Houses** | Placidus, Whole Sign, Equal |
| **Analysis** | Chart wheel, aspects, element and modality balance |
| **Transits** | Current or any date, compared with the birth chart |
| **Places** | Built-in city list plus online search, historical time zones |

## Quick start

[Download the ZIP](https://github.com/Tabirly/natal-chart-calculator/archive/refs/heads/main.zip), unpack it and open `en.html` in your browser.

## Add it to your site

Upload `dist/natal-chart.js` and paste:

```html
<div class="natal-chart" data-lang="en"></div>
<script src="natal-chart.js"></script>
```

| Attribute | Values | Meaning |
|---|---|---|
| `data-lang` | `en`, `tr` | Interface language (default `tr`) |
| `data-credit` | `off` | Hides the credit line |

The component renders inside a shadow root, so your site's styles and its styles stay apart.

## Accuracy

Planet positions, Ascendant, Midheaven and Placidus cusps were compared with Swiss Ephemeris for ten birth data sets between 1899 and 2070. The largest difference was 0.53 arcminutes.

## Privacy and external services

Calculations happen in the browser. The only external request is made when a visitor presses **Search** (or Enter) for a place: the typed text is sent to [OpenStreetMap Nominatim](https://nominatim.org/). Its [usage policy](https://operations.osmfoundation.org/policies/nominatim/) limits traffic; busy sites should use their own geocoding service (`src/services/nominatim.ts`).

## Build from source

```
npm install
npm run build
```

```
en.html, tr.html      ready-to-open pages
dist/natal-chart.js   the single file you add to your site
src/                  TypeScript and React source
```

## About the credit line

The credit line is a `nofollow` link to the live tool. Keeping it is appreciated, not required. Third-party licenses are listed in `THIRD-PARTY-NOTICES.txt`.

## More free tools from Tabirly

- [Zener Card Test](https://github.com/Tabirly/zener-card-test): 25-round ESP card test
- [Ganzfeld Test](https://github.com/Tabirly/ganzfeld-test): guided Ganzfeld ESP experiment

## License

[MIT](LICENSE) © 2026 Tabirly. Bugs and ideas: please open an issue.

<div align="center">

Made by [Tabirly](https://tabirly.com/en/)

</div>
