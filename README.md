| Iba angličtina | Prepínač SK/EN na úvodnej obrazovke, `lang` dokumentu || Implementácia sa odkláňala od návrhu | Rozmery, písmo Inter a varianty komponentov (`PageHeader`, `CallButton`, `DetailsForm`) podľa rámcov 360 × 720 | Figma návrh | Porovnanie screenshotov 360 × 720 s rámcami | Povinný krok *Map* pred volaním zdržiava | Výber núdze vedie priamo na *Call 112*# Tiesňová linka 112 – implementovaný prototyp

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

- **Hlavný scenár:**
  1. Na úvodnej obrazovke zvoľte *Fire*.
  2. Na obrazovke núdze skontrolujte polohu, ktorá sa odošle na 112.
  3. Voliteľne napíšte alebo nadiktujte podrobnosti a stlačte *Send*.
  4. Stlačte *Call 112* a počkajte na *Connected to 112* (zobrazí sa odoslaná poloha).
  5. Stlačte *End call* a potvrďte. Zobrazí sa *Fire Emergency Protocol*.
- **Problémový scenár (zlyhanie GPS a hovoru):** v paneli *Prototype simulation* pod aplikáciou zvoľte *GPS: None* a *Call: Fails*. Rovnaký stav nastaví adresa `?gps=unavailable&call=fails`.
  - Obrazovka núdze upozorní, že polohu nevieme zistiť. Volanie však nie je blokované.
  - Môžete napísať adresu alebo orientačný bod, prípadne označiť miesto na mape.
  - Prvý hovor zlyhá. Ponúkne sa *Try calling again* a predvyplnená núdzová SMS s polohou a podrobnosťami.
- **Neštandardné stavy:**
  - *GPS: Weak* – nepresná poloha ±180 m, varovanie a možnosť posunúť špendlík ťuknutím alebo šípkami.
  - Pokus odoslať prázdny popis – chybová správa pri poli.
  - Ukončenie hovoru – vyžaduje potvrdenie.
- **Jazyk:** rozhranie je predvolene v angličtine ako Figma návrh. Prepínač *SK / EN* je na úvodnej obrazovke, prípadne `?lang=sk`.
- **Responzivita:** zmeňte šírku okna. Od 768 px sa navigácia presunie hore a karty sú v dvoch stĺpcoch. Od 1024 px má mapa bočný panel. Na mobile (360 × 720) rozloženie zodpovedá rámcom vo Figme.

**Simulácia a hlasový vstup:**

- GPS aj hovor sú simulované lokálne. Prototyp nemá backend a **nevolá skutočne na 112**.
- Hlasový vstup používa skutočné rozpoznávanie reči prehliadača (Web Speech API). V prehliadačoch bez podpory sa vloží ukážkový text.

**Otvorenie z telefónu:** vďaka `server.host` sa dá prototyp otvoriť z telefónu alebo tabletu v rovnakej Wi-Fi sieti. Adresu „Network“ vypíše terminál po `npm run dev`.

## Videoprezentácia

<!-- TODO: vložte odkaz na video (Unlisted, max. 3 minúty) -->
Odkaz: **DOPLNIŤ**

## Reflexia

<!-- NÁVRH: skontrolujte, upravte podľa vlastných zistení a doplňte výsledky testovania. -->

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- **Kratší hlavný scenár.** V návrhu viedla cesta Home → Mapa → detail → hovor. Teraz vedie výber núdze priamo na obrazovku s tlačidlom *Volať 112* a poloha je zhrnutá priamo na nej. Mapa je voliteľná kontrola.
- **Problémové stavy namiesto jediného ideálneho.** Návrh poznal iba „LIVE ±5 m“. Pribudli stavy hľadania, slabého a chýbajúceho GPS. Polohu možno zadať adresou alebo špendlíkom. Pri zlyhaní hovoru je k dispozícii opakovanie a núdzová SMS.
- **Spätná väzba pri odoslaní podrobností.** Tlačidlo *Send* v návrhu nič neukázalo. Teraz má pole viditeľný label, validáciu, zoznam odoslaných správ s časom a hlasový vstup.
- **Obrazovka hovoru ukazuje stav.** Pribudol stav *spája sa → spojené* s časovačom a potvrdením odoslanej polohy. *End call* (aj šípka späť počas hovoru) vyžaduje potvrdenie.
- **Vizuálna zhoda s návrhom.** Rozmery, písmo (Inter), farby a rozloženie obrazoviek sú prenesené 1:1 z Figma rámcov 360 × 720. Nové prvky (poloha na obrazovke núdze, problémové stavy, hlasový vstup) používajú štýly existujúcich boxov a tlačidiel.
- **Obsah protokolov.** Protokol uvádzal „Call 101 or 112“ – 101 nie je slovenské tiesňové číslo. Opravené na 150 (hasiči) a 112.
- **Jazyk a prístupnosť.** Pribudli slovenčina s prepínačom SK/EN, prístupné názvy ikonových tlačidiel, stav polohy nielen farbou, ovládanie mapy klávesnicou a rozloženie pre tablet a desktop.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne

Povinný krok s mapou pred volaním. V návrhu musel používateľ najprv skontrolovať špendlík na mape a až potom sa dostal k tlačidlu *Call 112*. Mapa navyše vyzývala „then continue“ bez tlačidla na pokračovanie.

Pri implementácii problémového scenára sa ukázalo, že poloha nesmie byť podmienkou volania. Keď GPS nefunguje, mapa nemá čo ukázať a používateľ by uviazol. Poloha sa preto stala doplnkovou informáciou pri hovore, nie krokom pred ním.

### Ktorý problém zostal nevyriešený

- Poloha, hovor aj SMS sú simulované. Skutočné správanie (povolenia prehliadača, presnosť GPS v budovách, prenos polohy cez AML) nie je overené.
- Mapa je statická ilustrácia. Skutočné mapové podklady by priniesli načítavanie a offline problémy.
- Núdzová SMS je zjednodušená. SMS na 112 na Slovensku slúži najmä osobám so sluchovým postihnutím a vyžaduje registráciu.
- Rozpoznávanie reči vyžaduje podporovaný prehliadač a zabezpečený kontext (https alebo localhost). Inde sa vloží iba ukážkový text.
- Potvrdenie pri ukončení hovoru pridáva krok – nie je overené, či v strese neprekáža.

### Čo by som testoval alebo zmenil v ďalšej iterácii

- Čas od otvorenia aplikácie po stlačenie *Call 112*: porovnať s pôvodným návrhom, kde bola mapa povinná.
- Či používatelia v časovej tiesni pochopia stav polohy (*Slabé GPS*, *Bez GPS signálu*) a nájdu náhradné riešenie.
- Či formulár na podrobnosti pred hovorom neodvádza pozornosť od volania. Možno by mal byť dostupný až počas hovoru.
- Skutočné Geolocation API a správanie pri výpadku dát.

## Deklarácia použitia generatívnej AI

<!-- Upravte podľa pravidiel predmetu a podľa toho, čo ste naozaj použili. -->

Pri tvorbe prototypu bola použitá generatívna AI:

- **Figma Make** – vytvorenie hlavnej štruktúry obrazoviek a komponentov. <!-- ponechajte, iba ak ste ho použili -->
- **Claude (Anthropic)** – prepis návrhu z Figma Design do React komponentov, návrh štruktúry projektu, preklady SK/EN a koncept textu README.

Vygenerovaný kód som skontroloval, spustil a upravil; za výsledok zodpovedám ja.

## Nepovinné podklady

- Figma Design: https://www.figma.com/design/qfLiFDkB6mQLl440WxQvpf/UX2-Yulian-Shershun?node-id=158-3
- Online verzia: https://sergey276.github.io/emergency-112-prototype/

### Dizajnový systém

Použitý je **shadcn/ui** (Radix UI + Tailwind CSS). Farebné tokeny v `src/styles/globals.css` sú upravené podľa Figma návrhu: takmer čierna primárna farba, svetlosivé plochy a sivé okraje.

- **Rozšírenia** sú len dve: tokeny `--success` / `--warning` a variant `warning` komponentu Alert.
- **Vlastné komponenty** vznikli len tam, kde dizajnový systém nemá ekvivalent: simulovaná mapa, animácia hovoru, zoznam krokov protokolu a tlačidlo hlasového vstupu.

### Štruktúra kódu

```
src/
  components/ui/         komponenty dizajnového systému shadcn/ui
  components/layout/     hlavička, navigácia, prepínač jazyka, demo panel, správa fokusu
  components/emergency/  doménové komponenty (CallButton, LocationSummary, LocationProblem,
                         DetailsForm, VoiceButton, SimulatedMap, SmsFallbackDialog…)
  pages/                 obrazovky: Home, Map, Emergency, OtherEmergency, Call, Protocol
  state/                 simulácia, poloha, odoslané podrobnosti (React Context)
  i18n/                  texty SK/EN a jazykový kontext
  data/                  typy núdzových situácií, ikony, simulovaná poloha
  lib/                   hooky (simulácia hovoru, rozpoznávanie reči, titulok stránky)
  styles/                Tailwind a dizajnové tokeny
```

### Prehľad zmien

Každá skupina zmien je samostatný commit (`git log`).

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Povinný krok *Map* pred volaním zdržiava | Výber núdze vedie priamo na *Volať 112*, poloha zhrnutá na obrazovke | Heuristika efektivity, cieľ „čo najrýchlejšie zavolať“ | Overené automatizovaným prechodom scenára (Playwright) |
| Mapa vyzývala „then continue“ bez tlačidla | Tlačidlo *Poloha je správna – pokračovať* | Analýza Figma prototypu | Overené automatizovaným prechodom |
| Návrh neriešil chýbajúce alebo nepresné GPS | Stavy GPS, upozornenie, adresa, ručný špendlík, volanie nikdy neblokované | Požiadavka na problémový stav, prevencia chýb | Overené automatizovaným prechodom |
| Nevyriešené zlyhanie hovoru | *Hovor zlyhal*: opakovať, núdzová SMS s polohou | Pomoc pri zotavení z chyby | Overené automatizovaným prechodom |
| *Send* bez spätnej väzby | Label, validácia, zoznam odoslaných správ, hlasový vstup | Viditeľnosť stavu systému | Overené automatizovaným prechodom |
| Hovor bez stavu, *End call* bez ochrany | *Spája sa → Spojené*, časovač, potvrdenie polohy, potvrdenie ukončenia | Viditeľnosť stavu, prevencia chýb | Overené automatizovaným prechodom |
| Nekonzistentné tlačidlo *Call 112* a hlavičky | Spoločné komponenty `CallButton`, `PageHeader`, `DetailsForm` | Konzistentnosť | Kontrola obrazoviek |
| „Call 101 or 112“ – nesprávne číslo | 150 (hasiči) / 112 | Fakty o tiesňových linkách SR | Kontrola obsahu |
| Iba angličtina | Prepínač SK/EN, `lang` dokumentu | Cieľová skupina v Košiciach | Kontrola obrazoviek v oboch jazykoch |
| Ikonové tlačidlá bez názvu, stav iba farbou, mapa iba myšou | `aria-label`, text pri stave, šípky na mape, skip link, správa fokusu | WCAG 2.2 | Kontrola accessibility stromu |
| Pretekanie obsahu na 360 px | Úprava rozloženia, verzia pre tablet a desktop | Kontrola na 360 px a 1280 px | Overené screenshotmi |
| _Doplniť zistenia z používateľského testovania_ | | | Doplniť |
