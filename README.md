# TTHP Countdown

[**Avaa TTHP Countdown Vercelissä**](https://tthp-countdown.vercel.app/)

TTHP Countdown näyttää, kuinka monta päivää, tuntia, minuuttia ja sekuntia on jäljellä valitun tapahtuman alkuun. Päivämäärä ja kellonaika näkyvät aina Suomen ajassa. Kun tapahtuma alkaa, laskuri jää nollaan ja sivu näyttää aloitusviestin ja kuvat.

Sivu on toteutettu Next.jsin App Routerilla, Reactilla ja TypeScriptillä. Tyyleihin käytetään Tailwind CSS:ää ja animaatioihin Motionia.

## Paikallinen kehitys

Suositeltu kehitysympäristö on Node.js 22.18 tai uudempi ja pnpm 9.15.3. Asenna riippuvuudet ja käynnistä kehityspalvelin projektin juuressa.

```sh
pnpm install
pnpm dev
```

Avaa [localhost:3000](http://localhost:3000).

## Tapahtuman vaihtaminen

1. Avaa [src/data/events.ts](src/data/events.ts). Valitse olemassa oleva tapahtuma tai lisää uusi. Kenttä `title` määrää otsikon ja `targetDate` tapahtuman alkamisajan.
2. Avaa [countdown.tsx](src/components/countdown/countdown.tsx). Etsi `const { title, targetDate }` ja vaihda yhtäläisyysmerkin oikealle puolelle valitsemasi tapahtuma. Päivitä tarvittaessa myös `import`-rivi.
3. Tarkista myös [otsikko ja kuvat](src/components/countdown/countdown-hero.tsx) sekä [laskurin tekstit](src/components/countdown/countdown-timer.tsx). Ravikuvat ja aloitusviesti on määritetty erikseen, joten ne eivät vaihdu tapahtuman mukana.

Esimerkiksi Ravisitsien alkuaika 22.1.2027 klo 18.00 Suomen aikaa kirjoitetaan muodossa `2027-01-22T18:00:00+02:00`. Käytä tapahtumapäivän mukaista UTC-poikkeamaa, talvella `+02:00` ja kesällä `+03:00`.

## Keskeiset tiedostot

| Osa | Tiedostot |
| --- | --- |
| Ajan laskenta ja päivitys | [countdown.ts](src/lib/countdown.ts) ja [use-countdown.ts](src/components/countdown/use-countdown.ts) |
| Päivämäärän ja kellonajan esitystapa | [countdown-date.tsx](src/components/countdown/countdown-date.tsx) |
| Ravihevoset ja pyörivä TTHP-logo | [ravi-hero.tsx](src/components/heros/ravi-hero.tsx) ja [tthp-logo-video.tsx](src/components/tthp/tthp-logo-video.tsx) |
| Musiikkisoitin ja soittolista | [melo-player.tsx](src/components/melo-player.tsx), [songs.ts](src/data/songs.ts) ja [public/songs](public/songs) |
| Sivun nimi, kuvaus ja hakukoneasetukset | [layout.tsx](src/app/layout.tsx) |

Laskuri vertaa tavoiteaikaa laitteen kelloon kerran sekunnissa ja aina välilehden näkyvyyden muuttuessa. Näin aika päivittyy heti, kun palaat taustalla olleelle välilehdelle.

## Tarkistukset ja tuotantoajo

| Komento | Toiminto |
| --- | --- |
| `pnpm lint` | Tarkistaa lähdekoodin ESLintillä. |
| `pnpm typecheck` | Luo Next.jsin reittityypit ja tarkistaa TypeScript-tyypit. |
| `pnpm test` | Käynnistää [ajanlaskennan yksikkötestit](tests/countdown.test.mjs). |
| `pnpm build` | Kääntää tuotantoversion. Käännös lataa Geist-fontit Google Fontsista. |
| `pnpm start` | Käynnistää paikallisen tuotantopalvelimen käännöksen jälkeen. |
