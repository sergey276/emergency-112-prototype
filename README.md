# Emergency 112 – implementovaný prototyp

Webový prototyp aplikácie na rýchle privolanie pomoci na linku 112 so zdieľaním polohy (React + HTML + CSS).
Predmet UX2, 3. odovzdávka. Autor: Yulian Shershun.

Online verzia: https://sergey276.github.io/emergency-112-prototype/

## Inštalácia a spustenie

Potrebujete Node.js 20 alebo novší.

```bash
git clone https://github.com/sergey276/emergency-112-prototype.git
cd emergency-112-prototype
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše terminál (štandardne http://localhost:5173).

Produkčný build: `npm run build`, náhľad buildu: `npm run preview`.

### Ako prejsť scenáre

Prototyp zodpovedá Figma návrhu 1:1 (rámce 360 × 720). Najlepšie ho zobrazíte na telefóne alebo v DevTools so šírkou 360 px.

- **Hlavný scenár – požiar:**
  1. *Home* → *Fire*.
  2. *Map*: skontrolujte špendlík a pokračujte šípkou na karte *Your location*.
  3. *Fire Emergency*: voliteľne napíšte popis a stlačte *Send*.
  4. Stlačte *Call 112* → zobrazí sa *Calling 112...*.
  5. Stlačte *End call* → zobrazí sa *Fire Emergency Protocol*. Tlačidlo *View Map* otvorí mapu.
- **Dopravná nehoda:** rovnaký postup cez *Accident*.
- **Iná núdza:** *Home* → *Other emergency* → *Help us find you* → *Call 112* → *Calling 112...* → *End call* → *Emergency Protocol*.
- **Problémový scenár (zlyhanie GPS):** otvorte adresu s `?gps=unavailable` (napr. `/?gps=unavailable#/`).
  - Na mape sa zobrazí *No GPS signal* a špendlík sa dá umiestniť ťuknutím alebo šípkami.
  - Na obrazovke núdze sa zobrazí upozornenie s poľom pre adresu. Volanie nie je blokované.
  - `?gps=weak` simuluje nepresnú polohu (±180 m).
- **Problémový scenár (zlyhanie hovoru):** adresa s `?call=fails`. Po 2 s sa zobrazí *Call failed*.
  - Ponúkne sa *Try calling again*.
  - Druhou možnosťou je predvyplnená núdzová SMS s polohou.
- **Responzivita:** zmeňte šírku okna. Od 768 px sa navigácia presunie hore a karty na Home sú v dvoch stĺpcoch. Od 1024 px má mapa bočný panel.

**Simulácia:**

- GPS aj hovor sú simulované lokálne. Prototyp nemá backend a **nevolá skutočne na 112**.
- Problémové stavy sa zapínajú iba parametrom v adrese, aby predvolený vzhľad zostal presne podľa návrhu.

Vďaka `server.host` sa dá prototyp otvoriť aj z telefónu v rovnakej Wi-Fi sieti (adresu „Network“ vypíše terminál po `npm run dev`).

## Videoprezentácia

<!-- TODO: vložte odkaz na video (Unlisted, max. 3 minúty) -->
Odkaz: **DOPLNIŤ**

## Reflexia

<!-- NÁVRH: skontrolujte, upravte podľa vlastných zistení a doplňte výsledky testovania. -->

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- **Vizuálne nič.** Obrazovky, texty, rozmery, písmo (Inter), farby a poradie krokov sú prenesené 1:1 z Figma rámcov 360 × 720. Prototyp tak overuje presne navrhnutý dizajn.
- **Problémové stavy, ktoré návrh nemal.**
  - Zlyhanie alebo nepresnosť GPS: stav na mape, ručné umiestnenie špendlíka, pole pre adresu.
  - Zlyhanie hovoru: opakovanie a núdzová SMS s polohou.
  - Stavy sú navrhnuté v štýle existujúcich prvkov a zobrazia sa iba v problémovom scenári.
- **Neviditeľné úpravy pre prístupnosť.**
  - Ikonové tlačidlá majú textové názvy, mapa je ovládateľná klávesnicou.
  - Odkaz *Skip to content*, správa fokusu po zmene obrazovky, `<title>` každej obrazovky.
  - Viditeľný fokus pri ovládaní klávesnicou, oznámenia pre čítačky obrazovky.
- **Responzivita.** Návrh existuje iba pre mobil. Pre tablet a desktop pribudlo prispôsobenie rozloženia.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne

**Povinný krok s mapou pred volaním.** Pri požiari a nehode musí používateľ najprv skontrolovať špendlík na mape. K tlačidlu *Call 112* sa dostane až šípkou na karte *Your location*. Text na mape „…then continue“ pritom neukazuje, čím pokračovať – šípka nie je ako tlačidlo rozpoznateľná.

V problémovom scenári bez GPS mapa nemá čo ukázať a krok zdržiava volanie. Rozhodnutie sme v implementácii ponechali, aby prototyp zodpovedal návrhu. V ďalšej iterácii by sme ho odstránili.

### Ktorý problém zostal nevyriešený

- Povinný krok s mapou pred volaním (pozri vyššie).
- Tlačidlo *Send* nedáva vizuálnu spätnú väzbu (návrh ju nemá, oznamuje sa iba čítačke obrazovky).
- Obrazovka hovoru neukazuje, či sa hovor spojil a či dispečer dostal polohu.
- Protokol požiaru uvádza „Call 101 or 112“ – 101 nie je slovenské tiesňové číslo (hasiči majú 150).
- Poloha, hovor aj SMS sú simulované; skutočné správanie (povolenia prehliadača, presnosť GPS) nie je overené.

### Čo by som testoval alebo zmenil v ďalšej iterácii

- Čas od otvorenia aplikácie po stlačenie *Call 112*: s povinnou mapou a bez nej.
- Či používatelia nájdu pokračovanie z mapy (šípka na karte *Your location*).
- Spätnú väzbu po odoslaní popisu a stav hovoru (spojené / poloha odoslaná).
- Opravu čísla v protokole a zrozumiteľnosť problémových stavov GPS v časovej tiesni.

## Deklarácia použitia generatívnej AI

<!-- Upravte podľa pravidiel predmetu a podľa toho, čo ste naozaj použili. -->

Pri tvorbe prototypu bola použitá generatívna AI:

- **Figma Make** – vytvorenie hlavnej štruktúry obrazoviek a komponentov. <!-- ponechajte, iba ak ste ho použili -->
- **Claude (Anthropic)** – prepis návrhu z Figma Design do React komponentov, návrh štruktúry projektu a koncept textu README.

Vygenerovaný kód som skontroloval, spustil a upravil; za výsledok zodpovedám ja.

## Nepovinné podklady

- Figma Design: https://www.figma.com/design/qfLiFDkB6mQLl440WxQvpf/UX2-Yulian-Shershun?node-id=158-3
- Online verzia: https://sergey276.github.io/emergency-112-prototype/

### Dizajnový systém

Použitý je **shadcn/ui** (Radix UI + Tailwind CSS). Tokeny v `src/styles/globals.css` sú nastavené podľa Figma návrhu: farby, okraje, polomery 12/16 px, písmo Inter.

Vlastné komponenty vznikli len tam, kde dizajnový systém nemá ekvivalent:

- simulovaná mapa,
- animácia hovoru,
- zoznam krokov protokolu,
- karty typov núdze.

### Štruktúra kódu

```
src/
  components/ui/         komponenty dizajnového systému shadcn/ui
  components/layout/     hlavička (varianty podľa rámcov), spodná navigácia, správa fokusu
  components/emergency/  doménové komponenty (CallButton, LocationCard, DetailsForm,
                         SimulatedMap, LocationProblem, SmsFallbackDialog…)
  pages/                 obrazovky: Home, Map, Emergency, OtherEmergency, Call, Protocol
  state/                 simulácia, poloha, odoslané podrobnosti (React Context)
  i18n/                  texty rozhrania (EN podľa návrhu, SK cez ?lang=sk)
  data/                  typy núdzových situácií, ikony, simulovaná poloha
  lib/                   hooky (simulácia hovoru, titulok stránky)
  styles/                Tailwind a dizajnové tokeny
```

### Prehľad zmien

Každá skupina zmien je samostatný commit (`git log`).

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Návrh nerieši chýbajúce alebo nepresné GPS | Stav *No GPS signal* / *Weak GPS*, ručné umiestnenie špendlíka, pole pre adresu; volanie nie je blokované | Požiadavka na problémový stav, prevencia chýb | Overené automatizovaným prechodom (Playwright) |
| Návrh nerieši zlyhanie hovoru | Obrazovka *Call failed*: opakovať hovor, núdzová SMS s polohou | Pomoc pri zotavení z chyby | Overené automatizovaným prechodom |
| Ikonové tlačidlá bez názvu, mapa iba pre myš | `aria-label`, ovládanie mapy šípkami, skip link, správa fokusu, `<title>` | WCAG 2.2 | Kontrola accessibility stromu |
| Návrh existuje iba pre mobil | Rozloženie pre tablet a desktop | Požiadavka na responzivitu | Overené screenshotmi 360 px a 1280 px |
| Implementácia sa odkláňala od návrhu | Rozmery, písmo, texty a poradie krokov presne podľa rámcov 360 × 720 | Figma návrh | Porovnanie screenshotov s rámcami |
| _Doplniť zistenia z používateľského testovania_ | | | Doplniť |
