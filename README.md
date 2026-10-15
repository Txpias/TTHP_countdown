# Ensilumet Countdown

Suomenkielinen countdown-sivu TTHP:n Ensilumet-tapahtumaa varten. Toteutus käyttää Next.js App Routeria, Reactia, TypeScriptiä, Tailwind CSS:ää ja Motionia.

## Käynnistäminen

Vaatimukset:

- Node.js 22 tai uudempi
- pnpm 9

Asenna riippuvuudet ja käynnistä kehityspalvelin:

```sh
pnpm install
pnpm dev
```

Sovellus avautuu osoitteessa [http://localhost:3000](http://localhost:3000).

## Otsikon ja tavoiteajan muuttaminen

Ajastimen asetukset määritetään suoraan tiedostossa `src/lib/countdown.ts`:

```ts
export const DEFAULT_COUNTDOWN = {
  title: "Ensilumet 2026",
  targetDate: "2026-11-18T00:00:00+02:00",
};
```

`targetDate` on ISO 8601 -aikaleima. Käytä Suomen talviajalle aikavyöhykettä `+02:00`, kesäajalle `+03:00` tai UTC-ajalle `Z`.

Sovellus ei käytä localStoragea eikä sisällä käyttöliittymää päivämäärän muuttamiseen. Julkaistu otsikko ja tavoiteaika tulevat aina lähdekoodista.

## Video ja logo

Pyörivä TTHP-logo renderöidään komponentissa `src/components/tthp-logo-video.tsx`. Selain yrittää käyttää tiedostoja tässä järjestyksessä:

1. `public/TTHP_logo_chrome_pyoriva-transparent.webm` – läpinäkyvä ensisijainen versio
2. `public/TTHP_logo_chrome_pyoriva.mp4` – H.264-varaversio
3. `public/TTHP_logo_chrome_pyoriva.mov` – alkuperäinen varaversio

Video käynnistyy automaattisesti ilman ääntä ja toistuu jatkuvasti. Sen näkyvää kokoa säädetään wrapperin `h-*`- ja `w-*`-luokilla. Videon sisäistä zoomausta säädetään `scale-*`-luokalla.

Staattinen TTHP-logo sijaitsee tiedostossa `public/tthp-logo.svg`. Sama tiedosto toimii myös faviconina.

## Projektin rakenne

- `src/app` – sivu, layout, metadata, loading-näkymä ja globaalit tyylit
- `src/components/countdown` – countdownin otsikko, numerolaskuri, päivämäärä ja päivityshookki
- `src/components/tthp-logo-video.tsx` – animoitu videologo
- `src/components/header.tsx` – sivun header
- `src/components/ui` – yleiset käyttöliittymäkomponentit
- `src/lib/countdown.ts` – tavoiteaika ja jäljellä olevan ajan laskenta
- `public` – kuvat, SVG-logo ja videot
- `tests` – countdown-laskennan testit

Ajastin lasketaan jokaisella päivityksellä absoluuttisesta tavoiteajasta. Selain ei vähennä aikaa omasta aiemmasta arvostaan, joten välilehden taustalla pitäminen ei siirrä tavoitehetkeä. Kun tavoiteaika saavutetaan, arvot pysyvät nollassa ja käyttöliittymä siirtyy valmistumistilaan.

## Komennot

```sh
pnpm dev        # kehityspalvelin
pnpm lint       # ESLint
pnpm typecheck  # Next.js-reittityypit ja TypeScript
pnpm test       # countdownin yksikkötestit
pnpm build      # production-build
pnpm start      # production-palvelin
```

## Julkaisu

Hakukoneindeksointi on tällä hetkellä poistettu käytöstä `src/app/layout.tsx`-tiedoston metadatassa. Muuta `robots`-asetusta ennen julkaisua, jos sivun halutaan löytyvän hakukoneista.
