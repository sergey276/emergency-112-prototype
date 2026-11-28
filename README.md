# Emergency 112 – implementovaný prototyp

**Autor:** Yulian Shershun
**Téma:** mobilná aplikácia na rýchle privolanie pomoci (112) so zdieľaním polohy – Košice

Aplikácia pomáha človeku v strese (požiar, dopravná nehoda, iná núdza) čo najrýchlejšie zavolať na 112. Dispečerovi pri tom automaticky odošle polohu a voliteľne aj doplňujúce údaje. Po hovore zobrazí krátky protokol, ako postupovať.

## Odkazy

| Čo | Odkaz |
| --- | --- |
| Prototyp online | https://sergey276.github.io/emergency-112-prototype/ |
| Figma návrh (UX2) | https://www.figma.com/design/qfLiFDkB6mQLl440WxQvpf/UX2-Yulian-Shershun?node-id=158-3 |
| Figma Make projekt | _doplniť odkaz_ |
| Videoprezentácia | _doplniť odkaz_ |

## Spustenie

Požiadavky: Node.js 20+.

```bash
npm install
npm run dev        # vývojový server – http://localhost:5173
npm run build      # typová kontrola + produkčný build do dist/
```

Prototyp **nevolá skutočne na 112** a nepoužíva skutočné GPS – poloha aj hovor sú simulované lokálne.

### Simulácia problémových stavov

Na úvodnej obrazovke je tlačidlo **„Prototype: simulate GPS & call problems“**. Rovnaký stav sa dá nastaviť aj cez URL:

| URL | Stav |
| --- | --- |
| `/?gps=weak#/` | slabý GPS signál (nepresnosť ±180 m, poloha posunutá o ~130 m) |
| `/?gps=unavailable#/` | GPS nedostupné / poloha zamietnutá |
| `/?call=fails#/` | prvý pokus o hovor zlyhá (bez signálu), opakovaný pokus sa spojí |
| `/?gps=unavailable&call=fails#/` | kombinácia – najhorší prípad |

## Scenáre

### Hlavný scenár – nahlásenie požiaru

1. **Home** – používateľ zvolí *Fire*.
2. **Fire Emergency** – vidí veľké tlačidlo *Call 112*, polohu, ktorá sa odošle dispečerovi (súradnice, presnosť, stav LIVE), a voliteľný formulár na doplňujúce údaje (počet ľudí, zranenia).
3. Voliteľne odošle doplňujúce údaje, po odoslaní dostane potvrdenie s časom.
4. **Call 112** – stav *Calling 112…* → *Connected to 112* s časovačom a potvrdením, aká poloha bola odoslaná.
5. **End call** – potvrdenie ukončenia hovoru (ochrana pred omylom).
6. **Fire Emergency Protocol** – kroky, čo robiť počas čakania na pomoc, odkaz na mapu a možnosť zavolať znova.

Rovnako funguje *Accident*. *Other emergency* má navyše náhľad mapy a dôraz na opis situácie.

### Problémový scenár – nedostupná poloha a zlyhanie hovoru

1. Pri slabom alebo nedostupnom GPS sa na obrazovke núdze zobrazí upozornenie *We can't find your location*, resp. *Your location is inaccurate (±180 m)*.
2. Volanie **nie je blokované**. Používateľ môže:
   - napísať adresu alebo orientačný bod (odošle sa spolu s hovorom),
   - otvoriť mapu a ťuknutím (alebo šípkami na klávesnici) umiestniť špendlík,
   - skúsiť GPS znova.
3. Ak hovor zlyhá (*Call failed – No network signal*), aplikácia ponúkne:
   - *Try calling again*,
   - *Send emergency SMS instead* – predvyplnená SMS s typom núdze, GPS, adresou a odoslanými údajmi,
   - prechod na protokol.
4. Opakovaný hovor sa spojí a na obrazovke hovoru sa zobrazí, aké údaje o polohe dispečer dostal.

## Dizajnový systém

Použitý je **shadcn/ui** (Radix UI + Tailwind CSS), teda rovnaký základ, aký generuje Figma Make. Farebné tokeny v [`src/styles/globals.css`](src/styles/globals.css) sú upravené podľa Figma návrhu: takmer čierna primárna farba, svetlosivé plochy a sivé okraje.

- **Z dizajnového systému sa používajú** Button, Card, Alert, Badge, Input, Textarea, Label, Dialog, RadioGroup a Sonner (toast).
- **Rozšírenia dizajnového systému** sú len dve:
  - tokeny `--success` / `--warning`, pretože shadcn nemá farbu pre stav „LIVE“ ani varovanie,
  - variant `warning` komponentu Alert pre nepresnú polohu.
- **Vlastné komponenty** vznikli len tam, kde dizajnový systém nemá ekvivalent:
  - simulovaná mapa (`SimulatedMap`),
  - animácia hovoru (`CallWave`),
  - zoznam krokov protokolu (`ProtocolList`).

## Štruktúra kódu

```text
src/
├── App.tsx                    # routing (HashRouter) a providery
├── components/
│   ├── ui/                    # komponenty dizajnového systému shadcn/ui
│   ├── layout/                # AppLayout, BottomNav, PageHeader, RouteFocus, LocationAnnouncer
│   ├── emergency/             # doménové komponenty (CallButton, LocationSummary, LocationProblem,
│   │                          #   DetailsForm, SimulatedMap, MapControls, SmsFallbackDialog, …)
│   └── SimulationPanel.tsx    # panel na prepínanie simulovaných stavov
├── data/                      # obsah: typy núdze, protokoly, simulovaná poloha
├── lib/                       # pomocné hooky (useNow, useCallSimulation, useDocumentTitle), cn()
├── pages/                     # obrazovky: Home, Map, Emergency, OtherEmergency, Call, Protocol
├── state/                     # React Context: simulácia, poloha, odoslané údaje
└── styles/globals.css         # Tailwind + tokeny dizajnového systému
```

## Responzivita a prístupnosť

- **Mobil (od 320 px):**
  - jeden stĺpec, spodná navigácia,
  - hlavné tlačidlo *Call 112* je vždy v hornej časti obrazovky,
  - obsah nepreteká do šírky (overené na 360 px).
- **Tablet/desktop:**
  - navigácia sa presunie hore,
  - karty núdze sú v dvoch stĺpcoch,
  - obrazovka núdze má dva stĺpce (akcia vľavo, poloha a údaje vpravo),
  - mapa má bočný panel.
- **Prístupnosť (WCAG 2.2 AA):**
  - **Názvy a štruktúra:**
    - ikonové tlačidlá majú textové názvy,
    - formulárové polia majú viditeľné `label`, chyby sú prepojené cez `aria-describedby` a `aria-invalid`,
    - každá obrazovka má vlastný `<title>`.
  - **Navigácia klávesnicou:**
    - odkaz *Skip to content*,
    - po navigácii sa fokus presunie na nadpis,
    - viditeľný fokus na všetkých ovládacích prvkoch.
  - **Stavy a oznámenia:**
    - stav polohy nie je vyjadrený iba farbou, má vlastný text a ikonu,
    - zmeny stavu polohy oznamuje jeden `aria-live` región,
    - `role="alert"` majú iba skutočné problémy.
  - **Mapa:** je ovládateľná šípkami, inak má textovú alternatívu.
  - **Ovládanie a pohyb:**
    - dotykové ciele majú minimálne 44 × 44 px,
    - animácia hovoru rešpektuje `prefers-reduced-motion`.

## Zmeny oproti návrhu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Hlavný scenár mal povinný krok *Map* medzi výberom núdze a tlačidlom *Call 112*. V núdzi každý krok navyše zdržuje volanie. | Výber núdze vedie priamo na obrazovku s *Call 112*. Poloha je zhrnutá priamo tam, mapa je voliteľná kontrola. | Heuristika efektivity (Nielsen #7), cieľ „čo najrýchlejšie zavolať“ | Implementované, scenár overený E2E testom (Playwright) |
| Mapa vyzývala „…then continue“, ale tlačidlo na pokračovanie chýbalo. | Pridané tlačidlo *Location is correct – continue*. | Analýza Figma prototypu – slepá ulička vo flow | Implementované, overené E2E testom |
| Karty na Home tvrdili „Call emergency services“, hoci kliknutie hneď nevolá. | Popis karty opisuje typ situácie („Fire, smoke or explosion“). | Zhoda so skutočnosťou (Nielsen #2) | Implementované, neoverené s používateľmi |
| Návrh pokrýval iba ideálny stav „LIVE ±5 m“. Chýbalo, čo robiť bez GPS alebo pri nepresnej polohe. | Stavy *Searching / LIVE / Weak / No GPS / Set manually*, upozornenie s poľom pre adresu, ručné umiestnenie špendlíka, volanie nikdy nie je blokované. | Požiadavka zadania na problémový stav, heuristika prevencie chýb (Nielsen #5) | Implementované, overené E2E testom (simulácia) |
| Bez riešenia zostal aj prípad, keď sa hovor nespojí. | Obrazovka *Call failed*: opakovať hovor, predvyplnená núdzová SMS s polohou, prechod na protokol. | Problémový scenár, pomoc pri zotavení z chyby (Nielsen #9) | Implementované, overené E2E testom |
| *Send* pri popise problému nedával spätnú väzbu – nebolo jasné, či a komu sa správa odoslala. | Viditeľný label, označenie *(optional)*, validácia prázdneho textu, zoznam odoslaných správ s časom a toast. Údaje sa pridajú aj do SMS. | Viditeľnosť stavu systému (Nielsen #1) | Implementované, overené E2E testom |
| Obrazovka hovoru neukazovala, či sa spojil a či dispečer dostal polohu. *End call* malo rovnakú váhu ako ostatné prvky a šípka späť bola nejednoznačná. | Stavy *Calling → Connected* s časovačom, potvrdenie odoslanej polohy, červené *End call* s potvrdením, počas hovoru bez šípky späť. | Viditeľnosť stavu, prevencia chýb (omylom ukončený tiesňový hovor) | Implementované, overené E2E testom |
| Nekonzistentné obrazovky: na *Other emergency* bolo *Call 112* outline tlačidlo na konci stránky, inde čierne hore. Hlavičky mali rôzne zarovnanie a veľkosti. | Spoločné komponenty `CallButton`, `PageHeader`, `DetailsForm`. *Call 112* je všade primárne a hore. | Konzistentnosť (Nielsen #4), požiadavka zadania | Implementované |
| Protokol požiaru uvádzal „Call 101 or 112“. 101 nie je na Slovensku tiesňové číslo, hasiči majú 150. Protokol *Other* po hovore znova vyzýval volať 112. | Opravené na 150 / 112, kroky po hovore („Keep your phone on…“), doplnený výstražný trojuholník pri nehode. | Fakty o tiesňových linkách SR | Implementované |
| Ikonové tlačidlá (späť, zoom, centrovanie) nemali prístupný názov. Stav LIVE bol vyjadrený iba zelenou bodkou. Mapa bola ovládateľná len myšou. | `aria-label`, text pri stave, ovládanie mapy šípkami, skip link, správa fokusu, `aria-live`, reduced motion. | WCAG 2.2 (1.1.1, 1.4.1, 2.1.1, 2.4.1, 2.4.3, 4.1.2, 4.1.3) | Implementované, overené prechodom accessibility stromu (Playwright) |
| Pri šírke 360 px obsah pretekal do strany. Nápoveda na mape mala pár slov na riadok. | `grid-cols-1`, kratšie texty badge, presunutie nápovedy nad mapu, desktop rozloženie v dvoch stĺpcoch. | Kontrola na 360 px a 1280 px | Implementované, overené screenshotmi (scrollWidth = clientWidth) |
| _doplniť zistenia z vlastného používateľského testovania_ | | Používateľské testovanie UX2 | |

## Kritická reflexia

**Čo sa podarilo.** Hlavný scenár sa skrátil z piatich krokov (Home → Map → detail → hovor → protokol) na dva kliknutia po začatie hovoru, pričom kontrola polohy zostala dostupná. Najväčším prínosom je dopracovanie neštandardných stavov, ktoré pôvodný návrh vôbec neriešil: chýbajúca alebo nepresná poloha a zlyhaný hovor. Zásadné rozhodnutie bolo, že problém s polohou nikdy nesmie zablokovať volanie. Používateľ dostane náhradné riešenie (adresa, špendlík, SMS), ale *Call 112* zostáva prvé a vždy dostupné.

**Kompromisy a slabé miesta.**

- Prototyp je v angličtine ako pôvodný návrh. Pre cieľovú skupinu v Košiciach by bola vhodnejšia slovenčina (a angličtina pre cudzincov), čo sme nestihli.
- Mapa je statická simulácia. Skutočné mapové podklady by priniesli nové problémy (načítavanie, offline režim, presnosť vo vnútri budov).
- Potvrdenie pri *End call* pridáva krok. Pri tiesňovom hovore sme ochranu pred omylom uprednostnili, ale bez testovania nevieme, či nebude prekážať.
- Formulár na doplňujúce údaje je na obrazovke pred hovorom a odvádza pozornosť od volania. Riešili sme to označením *(optional)* a umiestnením pod tlačidlo *Call 112*. Je však otázne, či by nebol vhodnejší až počas hovoru.
- Núdzová SMS je zjednodušená. V skutočnosti SMS na 112 na Slovensku slúži najmä osobám so sluchovým postihnutím a vyžaduje registráciu – v reálnej aplikácii by sa to muselo zohľadniť.
- Simulačný panel je súčasťou UI iba pre potreby prototypu a videa.

**Overenie.**

- Oba scenáre sme overili automatizovaným prechodom v prehliadači (Playwright, 390 × 844) bez chýb v konzole.
- Rozloženie sme kontrolovali na 360 px a 1280 px.
- Prístupnosť sme kontrolovali cez accessibility strom (názvy prvkov, role, fokus).
- Zmeny zatiaľ **neboli overené s používateľmi**. Ďalším krokom by malo byť krátke testovanie s 3–5 ľuďmi zamerané na:
  - čas do stlačenia *Call 112*,
  - pochopenie stavu polohy,
  - reakciu na zlyhaný hovor.

## Postup tvorby a Git

1. **Figma Make** – _doplniť: čo bolo vygenerované (štruktúra obrazoviek, komponenty, varianty) a odkaz._
2. **Základná verzia v kóde** – obrazovky z Figma návrhu UX2 (Home, Map, Fire/Accident/Other, hovor, protokol) na stacku, ktorý exportuje Figma Make: Vite + React + TypeScript + Tailwind + shadcn/ui.
3. **Úpravy v zdrojovom kóde** – každá skupina zmien je samostatný commit (`git log`). Commity zodpovedajú riadkom tabuľky vyššie:

```text
Nastavenie projektu: Vite + React + TypeScript, Tailwind a dizajnový systém shadcn/ui
Základná verzia obrazoviek podľa Figma návrhu
Skrátenie hlavného scenára: Home -> detail núdze -> hovor
Problémový stav: slabý alebo nedostupný GPS signál
Stavy hovoru: spájanie, spojené s časovačom, zlyhanie s náhradným riešením
Doplňujúce údaje pre dispečera a konzistentnosť obrazoviek núdze
Obsah protokolov: slovenské čísla tiesňových liniek a kroky po hovore
Prístupnosť a responzivita
```

Do repozitára sa nenahráva `node_modules/`, `dist/` ani súbory IDE (pozri `.gitignore`).
