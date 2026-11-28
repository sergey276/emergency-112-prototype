import type { EmergencyType } from "@/data/emergencies";

export const LANGUAGES = ["sk", "en"] as const;
export type Lang = (typeof LANGUAGES)[number];

interface EmergencyTexts {
  label: string;
  cardDescription: string;
  screenTitle: string;
  question: string;
  subtitle?: string;
  protocolTitle: string;
  /** Protocol steps – same order as the icons in `data/emergencies.ts`. */
  protocol: string[];
}

const en = {
  appName: "Emergency 112",
  languageLabel: "Language",
  skipToContent: "Skip to content",
  back: "Back",
  close: "Close",
  callButton: "Call 112",
  nav: { label: "Main", home: "Home", map: "Map" },

  home: {
    docTitle: "Home",
    title: "What do you need?",
    subtitle: "Pick one. We call 112 and share your location.",
    locationLink: (city: string) => `Your location: ${city}. Show on map`,
  },

  emergencies: {
    fire: {
      label: "Fire",
      cardDescription: "Call emergency services",
      screenTitle: "Fire Emergency",
      question: "Fire emergency?",
      protocolTitle: "Fire Emergency Protocol",
      protocol: [
        "Crawl low under smoke and cover mouth and nose",
        "Pull the alarm and use a fire extinguisher (if safe)",
        "Use stairs, not the elevator, to evacuate",
        "Move to a designated safe meeting point outside",
        "Once you are safe, call 150 (fire brigade) or 112 if nobody has yet",
      ],
    },
    accident: {
      label: "Accident",
      cardDescription: "Call emergency services",
      screenTitle: "Accident Emergency",
      question: "Traffic accident?",
      subtitle: "Call 112 immediately and stay safe!",
      protocolTitle: "Traffic accident Protocol",
      protocol: [
        "Stay calm and ensure your safety",
        "Turn on hazard lights and set up the warning triangle",
        "Check for injuries",
        "Move to a safe location if possible",
        "Wait for rescuers and follow their instructions",
      ],
    },
    other: {
      label: "Other emergency",
      cardDescription: "Call emergency services",
      screenTitle: "Emergency",
      question: "Help us find you",
      subtitle: "Tap and describe your current situation in as much detail as possible.",
      protocolTitle: "Emergency Protocol",
      protocol: [
        "Stay calm and ensure your safety",
        "Assess the danger around you",
        "Keep your phone on – the dispatcher may call you back",
        "Check for injuries and help others if safe",
        "Move to a safe location",
        "Follow official instructions and wait for rescuers",
      ],
    },
  } as Record<EmergencyType, EmergencyTexts>,

  emergency: {
    whatNowTitle: "What now?",
    whatNowText: "Stay safe. The dispatcher will guide you.",
    detailsSection: "Location and details",
  },

  location: {
    sharedWith112: "Location shared with 112",
    searching: "Searching…",
    unknown: "Unknown",
    accuracy: (m: number) => `Accuracy ±${m} m · live`,
    checkOnMap: "Check on map",
    yourLocation: "Your location",
    locationUnknown: "Location unknown",
    copy: "Copy",
    copyLabel: "Copy coordinates",
    copied: "Coordinates copied",
    useGps: "Use GPS",
    adjustPin: "Adjust pin",
    setManuallyLabel: "Location set manually:",
    gpsCoords: (m: number | null) => `GPS coordinates (±${m ?? "?"} m):`,
    refresh: "Update in real time",
    mapLabel: "Map with your location",
    mapKeyboardHint: "Use arrow keys to move the pin.",
  },

  status: {
    searching: "Searching GPS…",
    live: (s: number) => `LIVE · updated ${s} s ago`,
    liveShort: (s: number) => `LIVE · ${s} s ago`,
    weak: (m: number | null) => `Weak GPS · ±${m} m`,
    unavailable: "No GPS signal",
    manual: "Set manually",
  },

  announcer: {
    searching: "Searching for your location.",
    live: "Location found.",
    weak: "Location is inaccurate.",
    unavailable: "Location is not available.",
    manual: "Location set manually.",
  },

  problem: {
    unavailableTitle: "We can't find your location",
    weakTitle: (m: number | null) => `Your location is inaccurate (±${m} m)`,
    text: "You can still call 112. Tell the dispatcher where you are, or add it below so it is shared with the call.",
    addressLabel: "Street, building or landmark",
    addressPlaceholder: "e.g. Hlavná 25, next to the cathedral",
    addressHint: "Shared with the dispatcher together with your call.",
    setPin: "Set pin on map",
    retryGps: "Try GPS again",
  },

  map: {
    title: "Map",
    hintPick: "Tap the map where you are to move the pin (or use arrow keys).",
    hintSearching: "Looking for your position…",
    hintCheck: "Check that the pin shows where you are, then continue.",
    pinMoved: "Pin moved – this location will be shared",
    continue: "Location is correct – continue",
    continueWithout: "Continue without location",
    controls: "Map controls",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    center: "Center map on my location",
  },

  details: {
    label: "Describe the problem",
    hint: "If possible, provide details about the number of people and injuries.",
    otherLabel: "Describe your problem:",
    otherPlaceholder: "Tap and describe your problem...",
    otherHint:
      "What happened, how many people need help and anything that helps rescuers find you.",
    optional: "(optional)",
    placeholder: "Describe the problem...",
    voiceSample: "Two people inside, one is injured, smoke on the third floor",
    error: "Write a few words before sending.",
    send: "Send",
    sentToast: "Details sent to the dispatcher",
    sentList: "Sent details",
    sentAt: (time: string) => `Sent ${time}`,
  },

  voice: {
    start: "Dictate by voice",
    stop: "Stop dictation",
    listening: "Listening… speak now",
    simulated: "Speech recognition is not available here – a sample text was inserted.",
    denied: "Microphone access is blocked. Allow it in the browser settings.",
    noSpeech: "No speech detected. Try again.",
    error: "Speech recognition failed. Try again or type the text.",
  },

  call: {
    header: "Emergency",
    connecting: "Calling 112…",
    connected: "Connected to 112",
    failed: "Call failed",
    noSignalTitle: "No network signal",
    noSignalText:
      "The call could not be connected. Try again, send an SMS, or move to an open space and call from any phone – 112 works without a SIM card.",
    smsSentTitle: "SMS sent",
    smsSentText: "Keep your phone on – the dispatcher may call or text you back.",
    retry: "Try calling again",
    whatNow: "What should I do now?",
    stayTitle: "Stay on the line",
    stayText: "Say what happened and where you are.",
    end: "End call",
    endConfirmTitle: "End the call with 112?",
    endConfirmText: "Only hang up when the dispatcher tells you to.",
    stay: "Stay on the line",
    disclaimer: "Prototype – no real call is made.",
    sharedLocation: "Location shared with the dispatcher:",
    sharedLocationMissing:
      "Your location could not be shared – say your address to the dispatcher.",
    inaccurate: "(inaccurate)",
  },

  sms: {
    open: "Send emergency SMS instead",
    title: "Emergency SMS to 112",
    description:
      "An SMS often gets through when a call does not. Your location is already included.",
    message: "Message",
    send: "Send SMS",
    sent: "Emergency SMS sent to 112 (simulated)",
    emergency: (label: string) => `EMERGENCY: ${label}.`,
    gps: (coords: string) => `GPS: ${coords}.`,
    address: (address: string) => `Address: ${address}.`,
    help: "Please send help.",
  },

  protocol: {
    intro: "Follow these steps while you wait for help.",
    viewMap: "View Map",
    callAgain: "Call 112 again",
  },

  demo: {
    label: "Prototype simulation",
    gps: "GPS",
    call: "Call",
    gpsLive: "Live",
    gpsWeak: "Weak",
    gpsUnavailable: "None",
    callConnects: "Connects",
    callFails: "Fails",
  },
};

export type Translations = typeof en;

const sk: Translations = {
  appName: "Tiesňová linka 112",
  languageLabel: "Jazyk",
  skipToContent: "Preskočiť na obsah",
  back: "Späť",
  close: "Zavrieť",
  callButton: "Volať 112",
  nav: { label: "Hlavná navigácia", home: "Domov", map: "Mapa" },

  home: {
    docTitle: "Domov",
    title: "Čo potrebujete?",
    subtitle: "Vyberte jednu možnosť. Zavoláme na 112 a pošleme vašu polohu.",
    locationLink: (city) => `Vaša poloha: ${city}. Zobraziť na mape`,
  },

  emergencies: {
    fire: {
      label: "Požiar",
      cardDescription: "Privolať záchranné zložky",
      screenTitle: "Požiar",
      question: "Horí?",
      protocolTitle: "Postup pri požiari",
      protocol: [
        "Pohybujte sa pri zemi pod dymom a zakryte si ústa a nos",
        "Spustite alarm a použite hasiaci prístroj (ak je to bezpečné)",
        "Na únik použite schody, nie výťah",
        "Presuňte sa na bezpečné zhromaždisko vonku",
        "Keď ste v bezpečí a nikto ešte nevolal, volajte 150 (hasiči) alebo 112",
      ],
    },
    accident: {
      label: "Nehoda",
      cardDescription: "Privolať záchranné zložky",
      screenTitle: "Dopravná nehoda",
      question: "Dopravná nehoda?",
      subtitle: "Okamžite volajte 112 a dbajte na svoju bezpečnosť!",
      protocolTitle: "Postup pri dopravnej nehode",
      protocol: [
        "Zachovajte pokoj a zaistite svoju bezpečnosť",
        "Zapnite výstražné svetlá a postavte výstražný trojuholník",
        "Skontrolujte, či nie sú zranení",
        "Ak je to možné, presuňte sa na bezpečné miesto",
        "Počkajte na záchranárov a riaďte sa ich pokynmi",
      ],
    },
    other: {
      label: "Iná núdzová situácia",
      cardDescription: "Privolať záchranné zložky",
      screenTitle: "Núdzová situácia",
      question: "Pomôžte nám nájsť vás",
      subtitle: "Ťuknite a opíšte svoju situáciu čo najpodrobnejšie.",
      protocolTitle: "Postup v núdzi",
      protocol: [
        "Zachovajte pokoj a zaistite svoju bezpečnosť",
        "Zhodnoťte nebezpečenstvo okolo seba",
        "Majte zapnutý telefón – dispečer vám môže zavolať späť",
        "Skontrolujte zranených a pomôžte, ak je to bezpečné",
        "Presuňte sa na bezpečné miesto",
        "Riaďte sa pokynmi a počkajte na záchranárov",
      ],
    },
  },

  emergency: {
    whatNowTitle: "Čo teraz?",
    whatNowText: "Zostaňte v bezpečí. Dispečer vás navedie.",
    detailsSection: "Poloha a podrobnosti",
  },

  location: {
    sharedWith112: "Poloha odoslaná na 112",
    searching: "Hľadám…",
    unknown: "Neznáma",
    accuracy: (m) => `Presnosť ±${m} m · live`,
    checkOnMap: "Skontrolovať na mape",
    yourLocation: "Vaša poloha",
    locationUnknown: "Poloha neznáma",
    copy: "Kopírovať",
    copyLabel: "Kopírovať súradnice",
    copied: "Súradnice skopírované",
    useGps: "Použiť GPS",
    adjustPin: "Upraviť špendlík",
    setManuallyLabel: "Poloha nastavená ručne:",
    gpsCoords: (m) => `GPS súradnice (±${m ?? "?"} m):`,
    refresh: "Aktualizovať v reálnom čase",
    mapLabel: "Mapa s vašou polohou",
    mapKeyboardHint: "Špendlík posuniete šípkami.",
  },

  status: {
    searching: "Hľadám GPS…",
    live: (s) => `LIVE · aktualizované pred ${s} s`,
    liveShort: (s) => `LIVE · pred ${s} s`,
    weak: (m) => `Slabé GPS · ±${m} m`,
    unavailable: "Bez GPS signálu",
    manual: "Nastavené ručne",
  },

  announcer: {
    searching: "Zisťujem vašu polohu.",
    live: "Poloha zistená.",
    weak: "Poloha je nepresná.",
    unavailable: "Poloha nie je k dispozícii.",
    manual: "Poloha nastavená ručne.",
  },

  problem: {
    unavailableTitle: "Nevieme zistiť vašu polohu",
    weakTitle: (m) => `Vaša poloha je nepresná (±${m} m)`,
    text: "Na 112 môžete volať aj tak. Povedzte dispečerovi, kde ste, alebo to napíšte nižšie – odošle sa spolu s hovorom.",
    addressLabel: "Ulica, budova alebo orientačný bod",
    addressPlaceholder: "napr. Hlavná 25, pri Dóme",
    addressHint: "Odošle sa dispečerovi spolu s hovorom.",
    setPin: "Označiť na mape",
    retryGps: "Skúsiť GPS znova",
  },

  map: {
    title: "Mapa",
    hintPick: "Ťuknite na mapu tam, kde ste (alebo použite šípky).",
    hintSearching: "Zisťujem vašu polohu…",
    hintCheck: "Skontrolujte, či špendlík ukazuje, kde ste, a pokračujte.",
    pinMoved: "Špendlík presunutý – odošle sa táto poloha",
    continue: "Poloha je správna – pokračovať",
    continueWithout: "Pokračovať bez polohy",
    controls: "Ovládanie mapy",
    zoomIn: "Priblížiť",
    zoomOut: "Oddialiť",
    center: "Vycentrovať mapu na moju polohu",
  },

  details: {
    label: "Opíšte problém",
    hint: "Ak môžete, uveďte počet ľudí a zranení.",
    otherLabel: "Opíšte svoj problém:",
    otherPlaceholder: "Ťuknite a opíšte problém...",
    otherHint:
      "Čo sa stalo, koľko ľudí potrebuje pomoc a čokoľvek, čo pomôže záchranárom nájsť vás.",
    optional: "(nepovinné)",
    placeholder: "Opíšte problém...",
    voiceSample: "Vnútri sú dvaja ľudia, jeden je zranený, dym na treťom poschodí",
    error: "Pred odoslaním napíšte aspoň pár slov.",
    send: "Odoslať",
    sentToast: "Podrobnosti odoslané dispečerovi",
    sentList: "Odoslané podrobnosti",
    sentAt: (time) => `Odoslané ${time}`,
  },

  voice: {
    start: "Diktovať hlasom",
    stop: "Zastaviť diktovanie",
    listening: "Počúvam… hovorte",
    simulated: "Rozpoznávanie reči tu nie je dostupné – vložili sme ukážkový text.",
    denied: "Prístup k mikrofónu je zablokovaný. Povoľte ho v nastaveniach prehliadača.",
    noSpeech: "Nezachytili sme žiadnu reč. Skúste to znova.",
    error: "Rozpoznávanie reči zlyhalo. Skúste to znova alebo text napíšte.",
  },

  call: {
    header: "Tiesňové volanie",
    connecting: "Volám 112…",
    connected: "Spojené so 112",
    failed: "Hovor zlyhal",
    noSignalTitle: "Bez signálu siete",
    noSignalText:
      "Hovor sa nepodarilo spojiť. Skúste to znova, pošlite SMS alebo choďte na otvorené priestranstvo a volajte z akéhokoľvek telefónu – 112 funguje aj bez SIM karty.",
    smsSentTitle: "SMS odoslaná",
    smsSentText: "Majte zapnutý telefón – dispečer vám môže zavolať alebo napísať.",
    retry: "Skúsiť volať znova",
    whatNow: "Čo mám teraz robiť?",
    stayTitle: "Zostaňte na linke",
    stayText: "Povedzte, čo sa stalo a kde ste.",
    end: "Ukončiť hovor",
    endConfirmTitle: "Ukončiť hovor so 112?",
    endConfirmText: "Zložte až vtedy, keď vám to povie dispečer.",
    stay: "Zostať na linke",
    disclaimer: "Prototyp – žiadny skutočný hovor sa neuskutoční.",
    sharedLocation: "Poloha odoslaná dispečerovi:",
    sharedLocationMissing: "Vašu polohu sa nepodarilo odoslať – povedzte dispečerovi adresu.",
    inaccurate: "(nepresná)",
  },

  sms: {
    open: "Poslať núdzovú SMS",
    title: "Núdzová SMS na 112",
    description: "SMS sa často dostane aj tam, kde hovor nie. Vaša poloha je už vložená.",
    message: "Správa",
    send: "Odoslať SMS",
    sent: "Núdzová SMS odoslaná na 112 (simulácia)",
    emergency: (label) => `NÚDZA: ${label}.`,
    gps: (coords) => `GPS: ${coords}.`,
    address: (address) => `Adresa: ${address}.`,
    help: "Prosím, pošlite pomoc.",
  },

  protocol: {
    intro: "Kým čakáte na pomoc, postupujte podľa týchto krokov.",
    viewMap: "Zobraziť mapu",
    callAgain: "Volať 112 znova",
  },

  demo: {
    label: "Simulácia prototypu",
    gps: "GPS",
    call: "Hovor",
    gpsLive: "Funguje",
    gpsWeak: "Slabé",
    gpsUnavailable: "Žiadne",
    callConnects: "Spojí sa",
    callFails: "Zlyhá",
  },
};

export const translations: Record<Lang, Translations> = { sk, en };

export const LOCALES: Record<Lang, string> = { sk: "sk-SK", en: "en-GB" };
