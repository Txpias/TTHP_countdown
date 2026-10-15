# Plaza Countdown

Suomenkielinen countdown-sivu. Next.js App Router, React, strict TypeScript, Tailwind CSS v4 ja shadcn/ui (Base UI). Käyttöliittymä on pysyvästi tumma.

## Kehitys

Node.js 22 tai uudempi (testit käyttävät Node.js:n TypeScript-tukea).

```sh
npm ci
npm run dev
```

Sovellus: http://localhost:3000

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Otsikko ja tavoiteaika

Muokkaa yhteistä oletusta tiedostossa `src/lib/countdown.ts`. Esimerkkiaika on **1.1.2027 klo 00.00 Suomen aikaa**. ISO-aikaleimassa on oltava aikavyöhyke (`+02:00` talvella, `+03:00` kesällä tai `Z` UTC-ajalle).

Sivun **Muokkaa ajastinta** -painike muuttaa otsikon ja päivämäärän kyseisessä selaimessa. Asetukset tallennetaan localStorageen ja synkronoituvat saman selaimen välilehtiin. Lomakkeen aika tulkitaan laitteen paikallisessa aikavyöhykkeessä, joka näkyy kentän alla. **Palauta oletus** poistaa oman asetuksen. Yhteisesti julkaistavaa asetusta varten muuta lähdekoodin oletusta; tämä versio ei sisällä taustajärjestelmää.

## Rakenne ja toiminta

- `src/app`: palvelimella renderöity runko, metadata ja tyylit.
- `src/components/countdown`: rajattu client-komponentti, ajastin ja asetusdialogi.
- `src/components/ui`: shadcn/ui-komponentit.
- `src/lib/countdown.ts`: laskenta, asetusten validointi ja oletukset.
- `tests`: ajastimen reunaehtojen ja tallennettujen asetusten testit.

Ajastin lasketaan absoluuttisesta tavoiteajasta eikä vähentämällä sekunteja. Taustalta palatessa aika päivitetään heti. Nolla pysyy nollana ja sivu näyttää valmistumistilan. Palvelimen ja selaimen ensimmäinen renderöinti käyttävät samaa placeholderia hydraatiovirheiden välttämiseksi. Ruudunlukijalle ei ilmoiteta jokaista sekuntia. Liike vähenee käyttöjärjestelmän asetusta kunnioittaen.

Geist-fontit optimoidaan `next/font`-rajapinnalla. Ensimmäinen tuotantokäännös tarvitsee verkkoyhteyden fonttien lataamiseen. Kehitys ja tuotantokäännös käyttävät Turbopackia.

Alkuversion hakukoneindeksointi on poistettu metadatassa käytöstä. Ota indeksointi käyttöön ja lisää lopullinen domain sekä jakokuvan metadata julkaisun yhteydessä.

## Riippuvuuksien tarkistus

15.10.2026: `npm audit --omit=dev` raportoi 0 haavoittuvuutta. Täysi audit raportoi 9 high-tason löydöstä kehitystyökalujen (ESLint / shadcn CLI) transitiivisessa `braces` / `micromatch` / `fast-glob` -ketjussa. Audit ei tarjoa nykyisiin pääversioihin yhteensopivaa korjausta. Tarkista korjatut versiot ennen CI-putken avaamista epäluotetuille syötteille; älä käytä `npm audit fix --force` -komentoa, joka ehdottaa vanhentuneita Next.js-työkaluversioita.
