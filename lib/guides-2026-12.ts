import type { Guide, Source } from "@/lib/guides"

// Ten guides added on 2026-12-18 in the SEO pass. Each one targets one search phrase that no other page on the site targets
// (see the keyword map in README.md). The same rules apply as in lib/guides.ts: cite every outside fact with [^source-id],
// and keep business claims to what the owner has confirmed (see lib/site.ts).

const src = {
  hellaAc: {
    id: "hella-ac",
    label: "HELLA Tech World: Car air-conditioning",
    url: "https://www.hella.com/techworld/uk/technical/car-air-conditioning/car-air-conditioning/",
  },
  behrCompact: {
    id: "behr-compact",
    label: "Behr Hella Service: Vehicle air conditioning, compact knowledge (PDF)",
    url: "https://www.autoairconparts.co.uk/VEHICLE_AIR_CONDITIONING_COMPACT_KNOWLEDGE.pdf",
  },
  aaRegas: {
    id: "aa-regas",
    label: "The AA (UK): Guide to air con regassing",
    url: "https://www.theaa.com/car-servicing/advice/guide-to-air-con-regassing",
  },
  denso: {
    id: "denso",
    label: "DENSO: A/C system troubleshooting guide (PDF)",
    url: "https://assets.sparkplugs.com/documents/Denso_AC_System_Troubleshooting_Guide.pdf",
  },
  pressureSwitch: {
    id: "pressure-switch",
    label: "Behr Hella Service: Pressure switches (PDF)",
    url: "https://www.techtips.ie/Hella-Ireland/aircon-pressure-switches.pdf",
  },
  frozenEvap: {
    id: "frozen-evap",
    label: "HELLA Tech World: Nissan Pathfinder, frozen evaporator",
    url: "https://hella.com/techworld/uk/bi/Nissan-Pathfinder-Frozen-Evaporator-9809",
  },
  mahleCondenser: {
    id: "mahle-condenser",
    label: "MAHLE Workshop Heroes: The air conditioning condenser",
    url: "https://workshop-heroes.mahle.com/en/article/air-conditioning-condenser",
  },
  radiatorFans: {
    id: "radiator-fans",
    label: "HELLA Tech World: Radiator fans",
    url: "https://www.hella.com/techworld/en/car-parts/thermal-management/radiator-fans/",
  },
  cabinFilters: {
    id: "cabin-filters",
    label: "HELLA Tech World: Cabin air filters",
    url: "https://www.hella.com/techworld/en/car-parts/filters/cabin-air-filters/",
  },
  blowers: {
    id: "blowers",
    label: "HELLA Tech World: Interior blowers",
    url: "https://www.hella.com/techworld/en/car-parts/thermal-management/a-c-interior-blowers/",
  },
  blowerResistors: {
    id: "blower-resistors",
    label: "HELLA Tech World: Interior blower resistors",
    url: "https://www.hella.com/techworld/uk/car-parts/thermal-management/interior-blower-resistors/",
  },
  mahleOdour: {
    id: "mahle-odour",
    label: "MAHLE Workshop Heroes: Aircon odours",
    url: "https://workshop-heroes.mahle.com/en/article/all-organic-right",
  },
  carsSmell: {
    id: "cars-smell",
    label: "Cars.com: What's that funky smell when I turn on the air conditioning? (2016)",
    url: "https://www.cars.com/articles/whats-that-funky-smell-when-i-turn-on-the-air-conditioning-1420663031752",
  },
  aaWater: {
    id: "aa-water",
    label: "The AA (UK): Water in the car footwell",
    url: "https://www.theaa.com/car-care/advice/repairs/water-in-car-foot-well",
  },
  racDemist: {
    id: "rac-demist",
    label: "RAC: How to demist your windscreen in double-quick time",
    url: "https://www.rac.co.uk/drive/advice/know-how/how-to-demist-your-windscreen-in-double-quick-time",
  },
  truckDiy: {
    id: "truck-diy",
    label: "trucksales.com.au: Why you shouldn't try DIY air con top-ups (2023)",
    url: "https://www.trucksales.com.au/editorial/details/why-you-shouldnt-try-diy-air-con-top-ups-143603/",
  },
  sealing: {
    id: "sealing",
    label: "Behr Hella Service: Sealing agents (PDF)",
    url: "https://www.techtips.ie/Hella-Ireland/aircon-sealing-agents.pdf",
  },
  delphi: {
    id: "delphi",
    label: "Delphi: What you need to know about air con regassing",
    url: "https://www.delphiautoparts.com/en-gb/mom/how-to/article/what-you-need-to-know-about-air-con-regassing",
  },
  racOverheat: {
    id: "rac-overheat",
    label: "RAC: Car overheating",
    url: "https://www.rac.co.uk/drive/advice/car-maintenance/car-overheating",
  },
  noClutch: {
    id: "no-clutch",
    label: "Behr Hella Service: Compressors without magnetic clutches (PDF)",
    url: "https://www.techtips.ie/Hella-Ireland/aircon-compressors-without-magnetic-clutches.pdf",
  },
  whatCar: {
    id: "whatcar",
    label: "What Car?: Run your air-conditioning once a week (2008)",
    url: "https://www.whatcar.com/news/run-your-air-conditioning-once-a-week/n3986",
  },
} satisfies Record<string, Source>

const published = "2026-12-18"

export const decemberGuides: Guide[] = [
  // 1. "car aircon not blowing cold air"
  {
    slug: "car-aircon-not-cold",
    label: "Aircon not blowing cold air",
    h1: "Car aircon not blowing cold air? The common causes",
    metaTitle: "Car aircon not blowing cold air? Common causes",
    metaDescription:
      "Car aircon blowing warm or only cool air? The common causes, from low gas and leaks to fans, filters and the compressor, and what to check before you book.",
    intro:
      "The most common reason is low gas, from a slow loss over the years or a leak. But a clogged cabin filter, a cooling fan that isn't running, a dirty condenser, an electrical fault or a compressor that won't engage can also stop the air getting cold. A regas only fixes the first of these, so it pays to know which one it is.",
    published,
    sections: [
      {
        heading: "What's the short answer?",
        blocks: [
          {
            type: "p",
            text: "If your aircon blows air but it isn't cold, think about **how** it lost its cold. A slow fade over a year or two usually means the gas is low. Cold that disappears within weeks of a regas points to a leak. Warm air only in traffic points to the cooling fan or condenser, and weak airflow points to the cabin filter or the blower fan. No cold at all, with no click from under the bonnet, can be low gas, a fuse, a relay or the compressor clutch.",
          },
          {
            type: "table",
            caption: "What the symptom usually points to",
            head: ["What you notice", "Likely causes", "Where to read more"],
            rows: [
              ["Cool but not cold, faded slowly", "Low gas", "[Aircon regas](/services/car-aircon-regas/)"],
              ["Cold again after a regas, then warm within weeks", "A leak", "[Gas leak repairs](/services/aircon-leak-repairs/)"],
              ["Cold while driving, warm in traffic", "Cooling fan or dirty condenser", "[Condenser and evaporator](/services/condenser-evaporator-repairs/)"],
              ["Cold at first, then warm after a while", "Pressure switch, relay or an iced evaporator", "[Cold then warm](/guides/aircon-cold-then-warm/)"],
              ["Hardly any air from the vents", "Cabin filter or blower fan", "[Cabin filter checks](/services/cabin-filter-replacement/)"],
              ["No cold at all, no click under the bonnet", "Low gas, fuse, relay or clutch", "[Compressor repairs](/services/aircon-compressor-repairs/)"],
            ],
          },
        ],
      },
      {
        heading: "How does the aircon make cold air?",
        blocks: [
          {
            type: "p",
            text: "Your aircon is a sealed loop of pipes with gas and oil inside. The compressor, driven by the engine's belt, squeezes the gas so it gets hot. The condenser at the front of the car lets that heat out to the outside air, and the gas turns to liquid. The liquid then passes through a small valve into the evaporator behind the dashboard, where it expands and soaks up heat from the air blowing over it. That cooled air is what comes out of your vents.[^behr-compact]",
          },
          {
            type: "p",
            text: "Every part of that loop has to work for the air to get cold. That is why one symptom, warm air, can have so many causes. Our guide [How does car aircon work?](/guides/how-car-aircon-works/) explains each part in more detail.",
          },
        ],
      },
      {
        heading: "Is the gas low?",
        blocks: [
          {
            type: "p",
            text: "Low gas is the most common cause of an aircon that has slowly lost its cold. The gas isn't used up as the aircon runs, but HELLA says up to 10% can escape each year, even from a new system, through hoses and seals.[^hella-ac] After a few years the cold fades enough to notice.",
          },
          {
            type: "p",
            text: "DENSO's troubleshooting guide lists not enough refrigerant as a main cause of poor cooling, and says to charge it to the proper amount only after any leak is repaired.[^denso] A regas puts back the amount of gas the carmaker specifies, with the right oil.[^behr-compact]",
          },
        ],
      },
      {
        heading: "Could it be a leak?",
        blocks: [
          {
            type: "p",
            text: "If the cold came back after a regas but faded again within weeks or months, gas is escaping faster than normal. Common leak points are hoses, the rubber O-rings at joints, the condenser at the front of the car, the compressor's shaft seal and the service valves. DENSO says oil stains at a joint, a seal or a bolt are a sign of a gas leak there.[^denso]",
          },
          {
            type: "note",
            title: "Don't keep topping up a leaking system",
            text: "Behr Hella says a leaking system should not be refilled until the leak has been found.[^behr-compact] The compressor's oil travels round with the gas, so running short of gas for a long time can damage the compressor.",
          },
        ],
      },
      {
        heading: "Is it only warm in traffic?",
        blocks: [
          {
            type: "p",
            text: "When you are moving, air rushes through the condenser at the front of the car and carries the heat away. When you stop, the electric cooling fan has to do that job.[^radiator-fans] If the fan isn't running, or the condenser fins are caked in dust and insects, the aircon goes warm in traffic and cold again once you drive off. DENSO lists dirty condenser and radiator fins and a poor radiator fan among the causes of high pressure and poor cooling.[^denso]",
          },
          {
            type: "p",
            text: "Watch your temperature gauge too. The same fan cools the engine radiator, so if the gauge climbs in traffic, stop somewhere safe and switch off. The RAC warns never to open the radiator cap while the engine is hot.[^rac-overheat]",
          },
        ],
      },
      {
        heading: "Is enough air coming out?",
        blocks: [
          {
            type: "p",
            text: "If the air is cold but there isn't much of it, the car will still feel warm. A clogged cabin filter is a common cause: HELLA says a blocked filter cuts the airflow and the aircon's cooling, and filters clog faster in dusty conditions.[^cabin-filters] A worn blower motor also gives weak airflow, and a failed blower resistor often leaves the fan working only on its top speed.[^blowers,blower-resistors]",
          },
        ],
      },
      {
        heading: "Does the compressor switch on?",
        blocks: [
          {
            type: "p",
            text: "On cars with a compressor clutch, you usually hear a click from under the bonnet when you press the aircon button. If there is no click and no cold, the compressor isn't being switched on. A pressure switch cuts power to the clutch when the gas pressure falls too low, to protect the compressor, so low gas is one cause.[^pressure-switch] DENSO also lists a burnt-out clutch coil, faulty wiring or fuses, and a clutch that slips.[^denso]",
          },
          {
            type: "p",
            text: "Many newer cars have a compressor with no clutch at all, which turns whenever the engine runs, so there is no click to listen for.[^no-clutch]",
          },
        ],
      },
      {
        heading: "What can you check yourself?",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Set it up properly", text: "Engine running, aircon button on, temperature at its coldest and the fan on a middle speed. Close the windows and try recirculation for a few minutes." },
              { title: "Try every fan speed", text: "If the fan works only on the top speed, or not at all, the fault is in the blower circuit, not the gas." },
              { title: "Listen for the click", text: "With the bonnet open and the engine idling, ask someone to switch the aircon on. Keep hands, hair and loose clothing well clear of the belts and fans." },
              { title: "Look at the front of the car", text: "Check whether the condenser behind the grille is caked in dirt or damaged by stones." },
              { title: "Check the cooling fan", text: "With the aircon on and the car standing, the fan at the front should come on. If it never does, tell us when you get in touch." },
              { title: "Think back", text: "When was it last regassed, and how long did it stay cold? That one answer often separates low gas from a leak." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will a regas fix my aircon if it isn't cold?",
        a: "Only if the gas is low and there is no fast leak. If the real problem is a fan, a relay, a blocked filter or the compressor, a regas won't help. That is why it helps to tell us what the aircon is doing first.",
      },
      {
        q: "My aircon blows hot air. Is that worse than cool air?",
        a: "Air that is as warm as outside usually means the compressor isn't running at all, for example because the gas is very low, a fuse or relay has failed, or the clutch isn't engaging. Air that is cool but not cold more often means the gas is getting low.",
      },
      {
        q: "Is it safe to drive with an aircon that isn't working?",
        a: "Usually, yes, but switch it off if you hear grinding or smell burning, and keep an eye on the temperature gauge. If the gauge climbs, stop somewhere safe and switch the engine off.",
      },
      {
        q: "Do you come to me to check it?",
        a: "Yes. We are a mobile service, so we come to your home, work or wherever your car is parked in Harare, check what is causing it and quote you for the repair.",
      },
    ],
    related: [
      { href: "/services/aircon-check-ups/", label: "Aircon check-ups" },
      { href: "/services/car-aircon-regas/", label: "R134a aircon regas" },
      { href: "/services/aircon-leak-repairs/", label: "Gas leak repairs" },
      { href: "/guides/aircon-cold-then-warm/", label: "Aircon blows cold then warm?" },
    ],
    cta: {
      title: "Aircon still not cold?",
      text: "Call or WhatsApp us with your car's make, model, year and where it's parked, and tell us what the aircon is doing. We come to you anywhere in Harare.",
      message: "Hi ProRegas, my car aircon isn't blowing cold. My car is a ",
    },
    sources: [src.behrCompact, src.hellaAc, src.denso, src.radiatorFans, src.racOverheat, src.cabinFilters, src.blowers, src.blowerResistors, src.pressureSwitch, src.noClutch],
  },

  // 2. "car aircon blows cold then warm"
  {
    slug: "aircon-cold-then-warm",
    label: "Aircon blows cold then warm",
    h1: "Why does my car aircon blow cold, then warm?",
    metaTitle: "Car aircon blows cold then warm? Why it happens",
    metaDescription:
      "Car aircon starts cold, then goes warm after a few minutes or in traffic? The usual causes, from low gas and pressure switches to fans and an iced evaporator.",
    intro:
      "An aircon that starts cold and then turns warm is usually being switched off by something. Low gas can make a pressure switch cut out the compressor, a cooling fan that isn't running can let the pressure climb in traffic, and an evaporator that ices up blocks the airflow. Each needs a different fix, so the pattern of when it goes warm is the best clue.",
    published,
    sections: [
      {
        heading: "When does it go warm?",
        blocks: [
          {
            type: "p",
            text: "Before anything else, notice **when** the cold fades. The timing points to the cause much better than the warm air itself.",
          },
          {
            type: "table",
            caption: "When the aircon goes warm, and what it usually means",
            head: ["When it goes warm", "Common causes"],
            rows: [
              ["Only when you stop or crawl in traffic", "Cooling fan not running, or a condenser clogged with dirt"],
              ["After 10 to 30 minutes of driving, with weaker airflow", "An evaporator that has iced up"],
              ["On and off every few seconds or minutes", "Low gas tripping the pressure switch, or a faulty switch or relay"],
              ["Randomly, sometimes for a whole trip", "A loose plug, relay or wiring fault, or a slipping clutch"],
              ["Warmer week by week", "Gas slowly escaping through a leak"],
            ],
          },
        ],
      },
      {
        heading: "Low gas and the pressure switch",
        blocks: [
          {
            type: "p",
            text: "Your aircon has a pressure switch that protects the compressor. When the gas pressure falls too low, the switch cuts power to the compressor clutch, because without enough gas the compressor isn't oiled properly.[^pressure-switch] As the pressure settles it can switch back on, so a system that is low on gas can cycle between cold and warm.",
          },
          {
            type: "p",
            text: "The pressure switch can also fail itself. Behr Hella says a faulty switch can stop the aircon working or make the clutch switch on and off too often.[^pressure-switch] So a cold-then-warm aircon doesn't always mean it needs gas, which is why we check before we regas.",
          },
        ],
      },
      {
        heading: "Warm in traffic: the cooling fan and condenser",
        blocks: [
          {
            type: "p",
            text: "The condenser at the front of the car has to get rid of the heat the aircon pulls out of the cabin. While you drive, the air rushing in does most of that work. When you stop, the electric cooling fan takes over.[^radiator-fans] If the fan, its relay or its fuse fails, the pressure rises, the cooling drops off and the aircon goes warm until you drive away again.",
          },
          {
            type: "p",
            text: "A condenser clogged with dust, insects and road dirt has the same effect, because the heat can't escape through blocked fins.[^mahle-condenser] DENSO lists dirty condenser fins and a poor radiator fan among the causes of high pressure and poor cooling.[^denso]",
          },
          {
            type: "note",
            title: "Watch the temperature gauge",
            text: "The same fan usually cools the engine radiator. If the gauge climbs while you sit in traffic, stop somewhere safe and switch the engine off, and don't open the radiator cap while it's hot.[^rac-overheat]",
          },
        ],
      },
      {
        heading: "Warm after a long drive: an iced evaporator",
        blocks: [
          {
            type: "p",
            text: "The evaporator behind the dashboard runs very cold. If it gets too cold, the moisture on it freezes into ice, which blocks the air passing through. The airflow from the vents drops and the air gets warmer, even though the fan is still on.[^frozen-evap] DENSO lists a frosted evaporator, with little air coming out, among its symptoms, and links it to a clogged or faulty expansion valve.[^denso]",
          },
          {
            type: "p",
            text: "A tell-tale sign is that the cold comes back after the car has been parked for a while and the ice has melted.",
          },
        ],
      },
      {
        heading: "Random cut-outs: relays, wiring and the clutch",
        blocks: [
          {
            type: "p",
            text: "If the aircon drops out at odd times, with no pattern, the problem is often electrical. DENSO lists faulty wiring, a failing fuse or relay, a burnt clutch coil and a clutch that slips, for example from low battery voltage or oil on the clutch face.[^denso] A clutch with too big a gap may not pull in at all when the aircon is switched on.[^denso]",
          },
        ],
      },
      {
        heading: "What to tell us",
        blocks: [
          {
            type: "ul",
            items: [
              "Your car's make, model and year, and where it's parked.",
              "How long it stays cold, and whether it goes warm only in traffic or while driving too.",
              "Whether the airflow from the vents drops when it goes warm.",
              "Whether you hear the compressor click on and off, and how often.",
              "When it was last regassed, and how long it stayed cold after that.",
            ],
          },
          {
            type: "p",
            text: "With that, we can usually tell whether to start with the gas, the fan, the switches or the evaporator. If you're not sure, book an [aircon check-up](/services/aircon-check-ups/) and we'll find out.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it normal for the compressor to click on and off?",
        a: "On many cars, yes. The clutch switches on and off now and then to stop the evaporator getting too cold. Clicking every few seconds, or with the air going warm each time, is worth checking.",
      },
      {
        q: "Will a regas fix an aircon that goes cold then warm?",
        a: "If the cause is low gas, yes, at least until any leak lets the gas out again. If the cause is the cooling fan, a relay, a faulty switch or an iced evaporator, a regas won't fix it.",
      },
      {
        q: "Why does it get cold again after I park for a while?",
        a: "That is typical of an evaporator that has iced up. Once the engine is off, the ice melts and the air can flow again, until it freezes up on the next long drive.",
      },
    ],
    related: [
      { href: "/services/aircon-check-ups/", label: "Aircon check-ups" },
      { href: "/services/aircon-electrical-fan-faults/", label: "Electrical and fan faults" },
      { href: "/services/condenser-evaporator-repairs/", label: "Condenser and evaporator repairs" },
      { href: "/guides/car-aircon-not-cold/", label: "Car aircon not blowing cold air?" },
    ],
    cta: {
      title: "Aircon going warm on you?",
      text: "Tell us when it goes warm and what your car is. We come to your home, work or wherever your car is parked in Harare.",
      message: "Hi ProRegas, my car aircon blows cold then goes warm. My car is a ",
    },
    sources: [src.pressureSwitch, src.radiatorFans, src.mahleCondenser, src.denso, src.racOverheat, src.frozenEvap],
  },

  // 3. "car aircon smell"
  {
    slug: "car-aircon-smell",
    label: "Aircon smells bad",
    h1: "Why does my car aircon smell? Musty, burning and other smells",
    metaTitle: "Why does my car aircon smell? Causes and fixes",
    metaDescription:
      "Musty, damp or burning smell from your car aircon vents? What each smell usually means, what you can do about it yourself, and when to get it checked.",
    intro:
      "A musty or damp smell from the vents almost always comes from the evaporator behind the dashboard, where moisture lets mould and bacteria grow, or from an old cabin filter. A burning smell is different and should be checked soon. Here is what each smell usually means and what helps.",
    published,
    sections: [
      {
        heading: "What does the smell tell you?",
        blocks: [
          {
            type: "table",
            caption: "Car aircon smells and their usual causes",
            head: ["Smell", "Usual cause", "What to do"],
            rows: [
              ["Musty, damp or like old socks, worst when you first switch on", "Mould and bacteria on the evaporator, or an old cabin filter", "New cabin filter, then evaporator cleaning if it stays"],
              ["Dusty, especially after the car has stood", "A dirty cabin filter or dust in the air box", "Check and replace the cabin filter"],
              ["Burning or hot plastic from behind the dashboard", "An overheating blower resistor or motor, or wiring", "Switch the fan off and have it checked soon"],
              ["Sweet, syrupy smell inside the car", "Possibly engine coolant from the heater", "Get it checked; watch the coolant level"],
              ["Exhaust or fuel smell", "Not the aircon itself, but air being drawn in from outside", "Get it checked straight away"],
            ],
          },
        ],
      },
      {
        heading: "Why does the aircon smell musty?",
        blocks: [
          {
            type: "p",
            text: "The aircon dries the air as it cools it, and the water it takes out of the air collects on the evaporator's thin fins. HELLA says condensation forms on the evaporator, which is why it needs disinfecting regularly.[^hella-ac] MAHLE explains that microorganisms grow on that moist surface and their deposits cause the smell.[^mahle-odour]",
          },
          {
            type: "p",
            text: "Cars.com adds that dust and grime stick to the damp fins after the engine is switched off, especially if you use recirculation, and that leaves and dirt can also block the drain that normally lets the water out under the car.[^cars-smell] The smell is usually strongest for the first minute after you switch the aircon on, as the first air pushes past the evaporator.",
          },
        ],
      },
      {
        heading: "Is the cabin filter to blame?",
        blocks: [
          {
            type: "p",
            text: "Often, yes. MAHLE says an old, heavily contaminated cabin filter can increase the germs in the system and, in some conditions, lead to mould.[^mahle-odour] HELLA adds that a clogged filter cuts the airflow, and filters clog faster on dusty roads.[^cabin-filters] Some filters have an activated carbon layer that helps remove smells.[^mahle-odour]",
          },
          {
            type: "p",
            text: "Most car makers recommend a new cabin filter at every service or once a year. If you have bought an imported car and don't know when it was last changed, it's a cheap first thing to check. We do [cabin filter checks and replacements](/services/cabin-filter-replacement/) wherever your car is parked in Harare.",
          },
        ],
      },
      {
        heading: "What can you do about a musty smell?",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Replace the cabin filter", text: "It's the most common cause and the cheapest fix. A carbon filter can help with smells too.[^mahle-odour]" },
              { title: "Dry the system before you park", text: "Cars.com suggests switching the aircon off and leaving the fan running for the last few minutes of a trip to help dry the evaporator. It calls this worth a try rather than a sure cure.[^cars-smell]" },
              { title: "Don't leave it on recirculation all the time", text: "Switch to fresh air once the car has cooled down, so the system isn't always recycling damp air.[^cars-smell]" },
              { title: "Keep the drain clear", text: "The water from the evaporator should drip out under the car through a small drain tube. If it's blocked, the water stays in the air box and the smell gets worse.[^cars-smell]" },
              { title: "Have the evaporator cleaned", text: "If the smell stays after a new filter, the evaporator itself may need cleaning and disinfecting. HELLA recommends disinfecting it regularly.[^hella-ac]" },
            ],
          },
          {
            type: "p",
            text: "Sprays into the air intake can mask a smell, but Cars.com warns they are likely only to reduce it for a while.[^cars-smell]",
          },
        ],
      },
      {
        heading: "What about a burning smell?",
        blocks: [
          {
            type: "p",
            text: "A burning or hot-plastic smell from behind the dashboard when the fan runs can mean the blower resistor or motor is overheating. HELLA says a worn blower motor draws more current, which can overheat and burn out the resistor.[^blower-resistors,blowers] Switch the fan off and have it checked soon, rather than waiting for it to fail. Our page on [electrical and fan faults](/services/aircon-electrical-fan-faults/) covers these faults.",
          },
          {
            type: "note",
            title: "Fumes inside the car",
            text: "A smell of exhaust or fuel inside the car is not an aircon fault and can be dangerous. Open the windows, stop somewhere safe and have the car checked before you drive it again.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a musty aircon smell bad for you?",
        a: "It comes from mould and bacteria growing on the damp evaporator, so it's worth dealing with, especially for anyone with allergies or asthma. A new cabin filter and, if needed, an evaporator clean usually sort it out.",
      },
      {
        q: "Why does the smell only last a minute?",
        a: "Because the first air through the system picks up the smell from the damp evaporator. Once the air has been flowing for a while it clears, until the car stands again.",
      },
      {
        q: "Will a regas get rid of the smell?",
        a: "No. The gas is sealed inside the pipes and has nothing to do with the smell. The cabin filter and the evaporator are where to look.",
      },
      {
        q: "Can you replace my cabin filter where the car is parked?",
        a: "Yes. We check your cabin filter wherever your car is parked in Harare and replace it if it's dirty or clogged. Send us your car's make, model and year for a price.",
      },
    ],
    related: [
      { href: "/services/cabin-filter-replacement/", label: "Cabin filter checks and replacements" },
      { href: "/services/condenser-evaporator-repairs/", label: "Condenser and evaporator repairs" },
      { href: "/guides/recirculation-vs-fresh-air/", label: "Recirculation or fresh air?" },
      { href: "/guides/car-aircon-maintenance-tips/", label: "How to look after your car aircon" },
    ],
    cta: {
      title: "Smell coming from your vents?",
      text: "Call or WhatsApp us with your car's make, model and year and what the smell is like. We come to you anywhere in Harare.",
      message: "Hi ProRegas, my car aircon smells. My car is a ",
    },
    sources: [src.hellaAc, src.mahleOdour, src.carsSmell, src.cabinFilters, src.blowerResistors, src.blowers],
  },

  // 4. "car aircon making noise"
  {
    slug: "car-aircon-noises",
    label: "Aircon making a noise",
    h1: "Car aircon making a noise? What rattles, squeals and clicks mean",
    metaTitle: "Car aircon making noise? Rattles, squeals, clicks",
    metaDescription:
      "Rattling, squealing, grinding or clicking when the car aircon is on? What each noise usually means, which ones are normal, and which need checking soon.",
    intro:
      "Not every aircon noise means the compressor is failing. A gentle click when you switch it on is normal on many cars, and squeals usually come from the drive belt. Rattles can come from loose brackets, pipes, the clutch bearing or the compressor itself, and noises from behind the dashboard usually come from the blower fan. Here is how to tell them apart.",
    published,
    sections: [
      {
        heading: "Which noises are normal?",
        blocks: [
          {
            type: "ul",
            items: [
              "**A single click from under the bonnet** when you switch the aircon on, on cars with a compressor clutch. That is the clutch engaging.",
              "**The occasional click on and off** while driving, as the clutch switches the compressor to stop the evaporator getting too cold.",
              "**A slight rise in engine note** when the compressor starts, because the engine has a little more work to do.",
              "**A soft hiss** from behind the dashboard just after you switch off, as the gas pressures even out.",
              "**Air rushing** from the vents on a high fan speed.",
            ],
          },
          {
            type: "p",
            text: "Some cars have compressors with no clutch at all. These turn whenever the engine runs, so there is no click when you press the aircon button.[^no-clutch]",
          },
        ],
      },
      {
        heading: "What does each noise usually mean?",
        blocks: [
          {
            type: "table",
            caption: "Car aircon noises and their common causes",
            head: ["Noise", "Where", "Common causes"],
            rows: [
              ["Squeal or screech, often at start-up", "Under the bonnet", "A worn or loose drive belt, or a weak tensioner"],
              ["Rumble or growl", "Under the bonnet", "A worn bearing in the belt tensioner or an idler pulley"],
              ["Rattle with the aircon off, quieter when it's on", "At the compressor pulley", "A worn clutch bearing"],
              ["Rattle or knock with the aircon on", "Under the bonnet", "A loose or cracked compressor bracket, pipes vibrating, or wear inside the compressor"],
              ["Rapid clicking on and off", "Under the bonnet", "Low gas tripping the pressure switch, or a faulty switch"],
              ["Rattle, whistle or ticking", "Behind the dashboard", "Leaves or debris in the blower fan, or a worn blower motor"],
            ],
          },
          {
            type: "p",
            text: "These causes come from DENSO's troubleshooting guide, which lists noise from the drive belt and tensioner, a broken idler pulley bearing, a clutch bearing that rattles when the clutch is not engaged, a cracked or loose compressor bracket, pipes resonating against the body, and noise from inside the compressor itself.[^denso]",
          },
        ],
      },
      {
        heading: "Does a noisy compressor always need replacing?",
        blocks: [
          {
            type: "p",
            text: "No. DENSO's troubleshooting guide lists several noises that are not the compressor at all: a cracked or loose compressor bracket, pipes vibrating against the body, and a condenser mount resonating, which it fixes by securing the pipes or fitting rubber between the mount and the body.[^denso] The belt, tensioner and clutch bearing are other common culprits, so they are worth ruling out before blaming the compressor itself.",
          },
          {
            type: "p",
            text: "A real internal compressor noise is usually a knocking or grinding that comes and goes with the aircon button, and gets louder over time. If the compressor does need replacing, the reason it failed has to be put right too, or the new one can fail the same way. Our [compressor repair and replacement](/services/aircon-compressor-repairs/) page explains why.",
          },
        ],
      },
      {
        heading: "Rapid clicking: low gas or a switch",
        blocks: [
          {
            type: "p",
            text: "If the compressor clicks on and off every few seconds, the pressure switch may be cutting it out. The switch stops the compressor when the gas pressure is too low, to protect it, and a faulty switch can make the clutch cycle too often.[^pressure-switch] Either way, the aircon usually cools poorly at the same time. Our guide [Why does my aircon blow cold, then warm?](/guides/aircon-cold-then-warm/) covers this in more detail.",
          },
        ],
      },
      {
        heading: "Noises from behind the dashboard",
        blocks: [
          {
            type: "p",
            text: "The blower fan sits behind the dashboard, usually on the passenger side. HELLA says a worn blower motor can grind, rattle or whistle, and gives weak airflow.[^blowers] Leaves and debris drawn in through the air intake can also catch on the fan. If the noise changes with the fan speed, the blower is the likely source, not the aircon itself. See [electrical and fan faults](/services/aircon-electrical-fan-faults/).",
          },
        ],
      },
      {
        heading: "What you can check safely",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Aircon on and off", text: "With the engine idling, switch the aircon on and off. A noise that starts and stops with the button is in the aircon. One that's there either way may be the belt or another pulley." },
              { title: "Change the fan speed", text: "If the noise changes with the fan speed, it's the blower fan behind the dashboard." },
              { title: "Look, don't touch", text: "Look at the belt for cracks or shine, and for oily marks around the compressor. Keep hands, hair and loose clothing well clear of the belts and fans while the engine runs." },
              { title: "Record it", text: "A short phone video with sound, sent to us on WhatsApp, helps us tell what the noise is before we come out." },
            ],
          },
          {
            type: "note",
            title: "Switch it off if it grinds",
            text: "A loud grinding or a burning smell from the compressor means switch the aircon off and have it checked before you use it again. Running a failing compressor can spread metal debris through the system.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it safe to drive with a noisy aircon?",
        a: "Usually, if you switch the aircon off. But if the noise is from the belt, remember that on many cars the same belt drives the alternator and other parts, so a squealing belt is worth checking soon.",
      },
      {
        q: "Why does my aircon rattle only when it's off?",
        a: "A rattle that stops when the clutch engages is often a worn clutch bearing in the compressor pulley. DENSO lists this as a rattle when the clutch is not engaged.",
      },
      {
        q: "Can you tell what the noise is from a video?",
        a: "Often we can get a good idea. Send a short video with sound to us on WhatsApp, along with your car's make, model and year, and we'll tell you what we think it is and quote you.",
      },
    ],
    related: [
      { href: "/services/aircon-compressor-repairs/", label: "Compressor repair and replacement" },
      { href: "/services/aircon-electrical-fan-faults/", label: "Electrical and fan faults" },
      { href: "/services/aircon-check-ups/", label: "Aircon check-ups" },
    ],
    cta: {
      title: "Hearing a new noise?",
      text: "WhatsApp us a short video with sound and your car's make, model and year. We come to you anywhere in Harare to check it.",
      message: "Hi ProRegas, my car aircon is making a noise. My car is a ",
    },
    sources: [src.noClutch, src.denso, src.pressureSwitch, src.blowers],
  },

  // 5. "car aircon leaking water inside"
  {
    slug: "aircon-water-leaking-inside-car",
    label: "Aircon leaking water inside",
    h1: "Car aircon leaking water inside the car? Causes and fixes",
    metaTitle: "Car aircon leaking water inside the car? Causes",
    metaDescription:
      "Water dripping under the car is normal with the aircon on, but water in the footwell isn't. The usual causes, like a blocked aircon drain, and what to do.",
    intro:
      "Clear water dripping under the car while the aircon runs is normal: it's moisture the aircon has taken out of the air. Water on the floor inside the car is not. A common cause is a blocked aircon drain, which makes that water collect behind the dashboard and spill into the footwell. A door seal or the heater can also be to blame.",
    published,
    sections: [
      {
        heading: "Is water under the car normal?",
        blocks: [
          {
            type: "p",
            text: "Yes. As the aircon cools the air, it also dries it. The water collects on the evaporator behind the dashboard and runs out through a small drain tube under the car.[^hella-ac,cars-smell] On a humid day you may see a small puddle under a parked car after a drive. That's a sign the drain is working.",
          },
          {
            type: "table",
            caption: "Water from the car: normal or not",
            head: ["What you see", "Normal?"],
            rows: [
              ["Clear, odourless water dripping under the front of the car after the aircon has been on", "Yes"],
              ["A wet carpet in the front passenger or driver footwell", "No, have it checked"],
              ["Water dripping from behind the dashboard or glovebox", "No, often a blocked drain"],
              ["Coloured or sweet-smelling liquid on the floor, or misted windows that smell sweet", "No, possibly coolant from the heater, have it checked"],
            ],
          },
        ],
      },
      {
        heading: "Why is water getting inside the car?",
        blocks: [
          {
            type: "p",
            text: "The AA names three common causes of water in a footwell: a blocked aircon drain hose, a damaged or deformed door seal, and a leaking heater matrix (the small radiator that heats the cabin).[^aa-water]",
          },
          {
            type: "ul",
            items: [
              "**A blocked aircon drain.** Leaves, dust and dirt can block the drain tube.[^cars-smell] The water then builds up in the air box behind the dashboard until it spills over onto the carpet, usually on the passenger side.",
              "**A kinked or loose drain tube.** After work behind the dashboard, the tube can be left disconnected or kinked, with the same result.",
              "**Door seals and the scuttle.** Rain can get in past a damaged door seal, or through the area at the base of the windscreen. The AA suggests running a hose round the door and the base of the windscreen to find the way in.[^aa-water]",
              "**The heater matrix.** A leak here puts coolant, not plain water, into the car. It often smells sweet and can mist up the windows.",
            ],
          },
        ],
      },
      {
        heading: "How do you tell the difference?",
        blocks: [
          {
            type: "p",
            text: "The AA's tip is simple: dry the carpet completely, then see when it gets wet again. If it gets wet again during normal driving in dry weather, the cause is likely to be the heater or the aircon, not rain getting in.[^aa-water]",
          },
          {
            type: "steps",
            items: [
              { title: "Dry it out", text: "Lift the mat and dry the carpet, and the padding underneath if you can." },
              { title: "Drive with the aircon on", text: "On a dry day, drive for 20 minutes or so with the aircon on. Then check whether water is dripping under the car." },
              { title: "Check the footwell", text: "If there's no drip under the car but the footwell is damp again, the drain is probably blocked." },
              { title: "Smell and touch", text: "Plain water has no smell. A sweet smell or a greasy feel suggests coolant." },
              { title: "Test after rain", text: "If it only gets wet after rain or a car wash, look at the door seals and the base of the windscreen." },
            ],
          },
        ],
      },
      {
        heading: "Why fix it quickly?",
        blocks: [
          {
            type: "p",
            text: "Water standing in the air box and under the carpet doesn't just make the car damp. Damp is what lets mould grow on the evaporator, which causes musty smells from the vents.[^cars-smell] Our guide [Why does my car aircon smell?](/guides/car-aircon-smell/) explains more. Wet carpets also mist up the windows, and water can reach wiring and electronic parts under the seats and dashboard on some cars.",
          },
          {
            type: "p",
            text: "Clearing a blocked drain is often a small job. A leaking heater matrix is a bigger repair and is a cooling system fault rather than an aircon one.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I stop using the aircon until it's fixed?",
        a: "If the drain is blocked, using the aircon adds more water behind the dashboard, so it's best to use it as little as possible until it's checked.",
      },
      {
        q: "There's no water under my car at all. Is that a problem?",
        a: "Not always. On a dry day, or on a short trip, the aircon may not take much water out of the air. But if your footwell is wet and nothing drips underneath, the drain is probably blocked.",
      },
      {
        q: "Is water inside the car caused by low gas?",
        a: "No. The gas is sealed inside the pipes. Water inside the car is moisture from the air, rain, or coolant, so a regas won't fix it.",
      },
    ],
    related: [
      { href: "/services/aircon-check-ups/", label: "Aircon check-ups" },
      { href: "/services/condenser-evaporator-repairs/", label: "Condenser and evaporator repairs" },
      { href: "/guides/car-aircon-smell/", label: "Why does my car aircon smell?" },
    ],
    cta: {
      title: "Wet footwell?",
      text: "Tell us your car's make, model and year and where the water is. We come to you anywhere in Harare to check it.",
      message: "Hi ProRegas, my car aircon is leaking water inside the car. My car is a ",
    },
    sources: [src.hellaAc, src.carsSmell, src.aaWater],
  },
]

decemberGuides.push(
  // 6. "how to demist car windows"
  {
    slug: "demist-car-windows",
    label: "Demist car windows fast",
    h1: "How to demist your car windows fast, using the aircon",
    metaTitle: "How to demist car windows fast with the aircon",
    metaDescription:
      "Misted windscreen in the rainy season? Why car windows mist up, the fastest way to clear them with the aircon and heater, and how to stop them misting again.",
    intro:
      "Switch the aircon on, turn the fan up, point the air at the windscreen and turn recirculation off. The aircon dries the air, so it clears mist much faster than the fan alone, and keeps it from coming back. If your aircon isn't working, the windows will mist up more easily and take longer to clear.",
    published,
    sections: [
      {
        heading: "The quickest way to clear a misted windscreen",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Switch the aircon on", text: "The RAC says to switch the aircon on because it helps remove moisture from the air in the car.[^rac-demist] It works with the heater too, so you can use it with warm air." },
              { title: "Aim the air at the glass", text: "Use the windscreen setting and turn the fan up. If the screen won't clear, the RAC suggests turning the heater up and blowing warm air at the glass.[^rac-demist]" },
              { title: "Turn recirculation off", text: "Recirculation keeps recycling the damp air from inside the car. The RAC's advice for a screen that won't clear is to keep the aircon on and recirculation off.[^rac-demist]" },
              { title: "Open a window slightly", text: "Opening the windows a little helps even out the humidity inside and outside the car.[^rac-demist]" },
              { title: "Wait until you can see", text: "Don't drive off until the glass is clear. The RAC warns that driving with your view blocked is dangerous, and says to pull over safely if mist builds up while you drive.[^rac-demist]" },
            ],
          },
        ],
      },
      {
        heading: "Why do car windows mist up?",
        blocks: [
          {
            type: "p",
            text: "Mist is water. Your breath and body heat make the air in the car warm and damp. When that air touches cold glass, the water in it condenses into tiny droplets on the inside of the windscreen. Wet clothes, umbrellas, damp mats and leaks all add more moisture.[^rac-demist]",
          },
          {
            type: "p",
            text: "That's why mist is worst on cool, rainy mornings and in a car full of people. In Harare's rainy season, a car that's been parked with wet umbrellas and shoes inside can mist up the moment you get in.",
          },
        ],
      },
      {
        heading: "Why the aircon clears mist so well",
        blocks: [
          {
            type: "p",
            text: "The aircon doesn't just cool the air, it dries it. As air passes over the cold evaporator behind the dashboard, the water in it condenses on the fins and drains away under the car.[^hella-ac] Drier air soaks up the mist on the glass instead of adding to it. The RAC adds that the aircon keeps the air dry, so the mist doesn't come back once the glass warms up.[^rac-demist]",
          },
          {
            type: "p",
            text: "So the aircon is worth having in good order even when the weather isn't hot. A car that's low on gas, or whose compressor isn't switching on, will take longer to clear its windows. If yours has got worse at demisting, that can be an early sign the aircon needs a look. See [R134a aircon regas](/services/car-aircon-regas/) or book an [aircon check-up](/services/aircon-check-ups/).",
          },
        ],
      },
      {
        heading: "How to stop the windows misting up",
        blocks: [
          {
            type: "ul",
            items: [
              "**Keep the inside of the glass clean.** Clean glass resists mist better than glass with a film of dirt or grease on it.[^rac-demist]",
              "**Get rid of damp.** Take wet umbrellas, coats and mats out of the car when you can, and dry wet carpets.[^rac-demist]",
              "**Use fresh air, not recirculation,** in wet weather. Our guide [Recirculation or fresh air?](/guides/recirculation-vs-fresh-air/) explains when each setting helps.",
              "**Check for leaks.** A damp footwell keeps adding water to the air. See [Car aircon leaking water inside the car?](/guides/aircon-water-leaking-inside-car/)",
              "**Change an old cabin filter.** A clogged filter cuts the airflow, so the fan can't push as much dry air at the glass.[^cabin-filters]",
              "**Keep the aircon working.** Running it now and then, even in cooler weather, keeps the system in use. What Car? advises running it about once a week.[^whatcar]",
            ],
          },
        ],
      },
      {
        heading: "Windows misting up when you switch the fan on?",
        blocks: [
          {
            type: "p",
            text: "If the windows mist up the moment you switch the fan on, damp may be sitting in the air box behind the dashboard. That can happen if the aircon drain is blocked, or if the aircon has been off and moisture has collected on the evaporator. Switching the aircon on dries the air and usually clears it. If it keeps happening, or you notice a musty smell too, have the drain and the evaporator checked.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use hot or cold air to demist?",
        a: "Either works with the aircon on, because it's the dry air that clears the mist. Warm air also warms the glass, which helps stop the mist forming again, so the RAC suggests turning the heater up if the screen won't clear.",
      },
      {
        q: "Does the aircon use gas when I demist?",
        a: "The aircon doesn't use up gas when it runs. The gas goes round a sealed system. It only needs a regas when some has escaped over time or through a leak.",
      },
      {
        q: "Why does my windscreen take ages to clear even with the aircon on?",
        a: "If the aircon isn't drying the air, the compressor may not be running, for example because the gas is low or a fuse or relay has failed. A clogged cabin filter can also cut the airflow. We can check it at your home or office in Harare.",
      },
    ],
    related: [
      { href: "/guides/recirculation-vs-fresh-air/", label: "Recirculation or fresh air?" },
      { href: "/services/car-aircon-regas/", label: "R134a aircon regas" },
      { href: "/services/cabin-filter-replacement/", label: "Cabin filter checks and replacements" },
    ],
    cta: {
      title: "Windows slow to clear?",
      text: "That can be the aircon. Send us your car's make, model and year and we'll come to you anywhere in Harare to check it.",
      message: "Hi ProRegas, my car windows take ages to demist. My car is a ",
    },
    sources: [src.racDemist, src.hellaAc, src.cabinFilters, src.whatCar],
  },

  // 7. "aircon regas kit" (comparison: DIY kit vs a professional regas)
  {
    slug: "diy-aircon-regas-kits",
    label: "DIY regas kits vs a proper regas",
    h1: "DIY aircon regas kits vs a professional regas: are they worth it?",
    metaTitle: "DIY aircon regas kit or a professional regas?",
    metaDescription:
      "Thinking of a DIY aircon top-up can? What a regas kit can and can't do, the risks of overfilling, mixing gases and sealants, and when a proper regas pays off.",
    intro:
      "A DIY top-up can adds gas, but it can't tell how much is already in the system, can't find or fix a leak and can't take out moisture. Motoring groups advise against it, mainly because too much gas, the wrong gas or a sealant can damage the compressor. A professional regas measures the gas out and back in to the carmaker's amount.",
    published,
    sections: [
      {
        heading: "What does a DIY regas kit do?",
        blocks: [
          {
            type: "p",
            text: "A DIY kit is usually a can of refrigerant with a hose and a small gauge that clips onto the aircon's low-pressure service port. You run the engine with the aircon on and let gas into the system until the gauge looks right. Some cans also contain extra oil, dye or a leak sealant.",
          },
          {
            type: "p",
            text: "The AA says it is possible to top up your aircon yourself, but it recommends having it done at a garage instead.[^aa-regas]",
          },
        ],
      },
      {
        heading: "DIY kit vs professional regas, side by side",
        blocks: [
          {
            type: "table",
            caption: "Comparing a DIY top-up can with a professional regas",
            head: ["", "DIY top-up can", "Professional regas"],
            rows: [
              ["How much gas goes in", "A guess from a small gauge, on top of whatever is left", "The old gas is taken out and the carmaker's amount is put back"],
              ["Moisture and air", "Stay in the system", "Removed by pulling a vacuum before refilling"],
              ["Oil", "Some cans add oil, some don't", "Fresh oil of the right type and amount"],
              ["Leaks", "Not found; sealant cans may block parts", "Leak test before refilling a system that was low"],
              ["Which gas", "Whatever is in the can", "The gas your car was built for"],
            ],
          },
          {
            type: "p",
            text: "Behr Hella describes the workshop process: check for leaks first and don't refill a leaking system, evacuate it for about 30 minutes to remove moisture, then fill the amount of gas the carmaker specifies with the correct oil.[^behr-compact] The AA says a technician removes the old gas and oil and replaces them with fresh, and does a leak test if the pressure was low.[^aa-regas]",
          },
        ],
      },
      {
        heading: "What can go wrong with a DIY top-up?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Too much gas.** Overfilling is a common DIY mistake. It raises the pressure and can make the system fail.[^truck-diy] Each system is built for a set amount of gas, and a top-up can't measure what's already inside.",
              "**The wrong gas.** The AA warns that mixing different gases can cause dangerous chemical reactions.[^aa-regas] Parts makers also warn that imitation or drop-in gases can reduce cooling and damage parts.[^delphi]",
              "**Damage to the compressor and valves.** The AA says a regas done wrongly can damage parts such as the compressor, valves and drier.[^aa-regas] The wrong gas can also stop the oil circulating properly.[^truck-diy]",
              "**Sealants.** Behr Hella says sealing agents are not a permanent repair and can't seal a leak that empties the system in a few days.[^sealing] If a sealant has been used, tell whoever services your aircon next.",
              "**Injury.** The AA warns that refrigerant can cause irritation or injury if not handled safely.[^aa-regas]",
              "**The leak is still there.** Topping up is only a temporary fix while the original leak isn't repaired.[^truck-diy]",
            ],
          },
          {
            type: "note",
            title: "Check your car's gas first",
            text: "Many newer cars use R1234yf rather than R134a, and the two must never be mixed. Our guide [Which aircon gas does my car use?](/which-aircon-gas/) shows how to check.",
          },
        ],
      },
      {
        heading: "Is a DIY kit ever worth it?",
        blocks: [
          {
            type: "p",
            text: "A can may bring some cold back for a while if the gas is a little low and there's no fast leak. But you won't know whether that was the problem. If the real cause is a fan, a relay, a blocked filter or the compressor, the can won't help, and if you overfill the system you may make things worse. Our guide [Car aircon not blowing cold air?](/guides/car-aircon-not-cold/) explains the other causes.",
          },
          {
            type: "p",
            text: "In some countries, adding gas without first fixing a leak or holding a licence is against the rules. In Australia, for example, it is illegal to simply top up an aircon system.[^truck-diy]",
          },
        ],
      },
      {
        heading: "What we do instead",
        blocks: [
          {
            type: "p",
            text: "We regas with R134a, and a standard R134a regas starts from $30. We come to your home, office or wherever your car is parked in Harare. If your car keeps losing gas, we check what's causing it and quote you for the repair, rather than just adding more. See our [R134a aircon regas](/services/car-aircon-regas/) page and [pricing](/pricing/).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use a DIY kit on an R1234yf car?",
        a: "Only with the gas the car was built for. R1234yf systems have different service fittings, and the gases must never be mixed. If you're not sure which gas your car uses, check the sticker under the bonnet or send us your make, model and year.",
      },
      {
        q: "I've already used a top-up can. Can you still regas my car?",
        a: "Usually, yes, but please tell us when you get in touch, especially if the can had a leak sealant in it. If your car uses R134a, we regas it from $30, and if it keeps losing gas we check what's causing it.",
      },
      {
        q: "How do I know if I've overfilled it?",
        a: "You can't easily tell without proper gauges. Poor cooling after a top-up, or a compressor that sounds strained, can be signs. Taking the gas out and putting in the right amount is the way to fix it.",
      },
    ],
    related: [
      { href: "/services/car-aircon-regas/", label: "R134a aircon regas" },
      { href: "/pricing/", label: "Regas prices" },
      { href: "/which-aircon-gas/", label: "Which aircon gas does my car use?" },
      { href: "/services/aircon-leak-repairs/", label: "Gas leak repairs" },
    ],
    cta: {
      title: "Get it regassed properly",
      text: "A standard R134a regas starts from $30, and we come to you anywhere in Harare. Send us your car's make, model and year.",
      message: "Hi ProRegas, I'd like a proper aircon regas. My car is a ",
    },
    sources: [src.aaRegas, src.behrCompact, src.truckDiy, src.delphi, src.sealing],
  },

  // 8. "how often should you regas car aircon"
  {
    slug: "how-often-regas-car-aircon",
    label: "How often to regas",
    h1: "How often should you regas your car aircon?",
    metaTitle: "How often should you regas your car aircon?",
    metaDescription:
      "How often does a car aircon need a regas? Most carmakers suggest about every two years. Signs yours needs one sooner, and when frequent regassing means a leak.",
    intro:
      "Most carmakers suggest having the aircon regassed about every two years. The gas isn't used up, but a little seeps out each year, so the cold fades slowly. If your car needs a regas every few months, it has a leak, and that needs fixing rather than more gas.",
    published,
    sections: [
      {
        heading: "The short answer: about every two years",
        blocks: [
          {
            type: "p",
            text: "The AA says most manufacturers recommend having your aircon regassed every two years.[^aa-regas] HELLA suggests an aircon check every 12 months and a full aircon service every two years, with the gas replaced and a leak test.[^hella-ac]",
          },
          {
            type: "p",
            text: "That's a guide, not a rule. A car whose aircon is still cold after two years may not need gas yet. What matters is how well it cools, and how quickly it lost its cold.",
          },
        ],
      },
      {
        heading: "Why does the gas run low at all?",
        blocks: [
          {
            type: "p",
            text: "Your aircon is a sealed system, and the gas goes round and round without being burned or used up. But it isn't perfectly sealed. HELLA says up to 10% of the gas can escape each year, even from a new system, through the rubber hoses and seals.[^hella-ac] The AA adds that gas can run down quite quickly in hot weather, when the aircon works hardest.[^aa-regas]",
          },
          {
            type: "p",
            text: "Lose 10% a year for two or three years and the aircon will cool noticeably less well. HELLA warns that low gas also raises the risk of damage to the compressor, because the compressor's oil travels round with the gas.[^hella-ac]",
          },
        ],
      },
      {
        heading: "Signs your aircon needs a regas",
        blocks: [
          {
            type: "ul",
            items: [
              "The air is cool, but not as cold as it used to be.",
              "The car takes longer to cool down after standing in the sun.",
              "The cold has faded slowly, over a year or two.",
              "The windscreen takes longer to clear when it mists up.",
              "You've bought a used car and don't know when it was last regassed. The AA lists a missing service record as a reason to have it done.[^aa-regas]",
            ],
          },
        ],
      },
      {
        heading: "How often is too often?",
        blocks: [
          {
            type: "table",
            caption: "How quickly the cold fades, and what it usually means",
            head: ["How long it stays cold after a regas", "What it usually means"],
            rows: [
              ["Two years or more", "Normal slow loss through hoses and seals"],
              ["About a year", "Worth a leak check at the next regas"],
              ["A few months", "A leak that needs finding and fixing"],
              ["Days or weeks", "A large leak; more gas will escape just as fast"],
            ],
          },
          {
            type: "p",
            text: "Behr Hella's advice is to check for leaks first and not to refill a leaking system.[^behr-compact] If you're regassing more than once a year, see our [gas leak repairs](/services/aircon-leak-repairs/) page.",
          },
        ],
      },
      {
        heading: "Does using the aircon more mean more regassing?",
        blocks: [
          {
            type: "p",
            text: "Not directly, because the gas isn't used up. In fact, leaving the aircon off for long periods can be worse. What Car? advises running the aircon about once a week, even in cooler weather, to keep the system in good order.[^whatcar] Our guide [How to look after your car aircon](/guides/car-aircon-maintenance-tips/) has more tips.",
          },
        ],
      },
      {
        heading: "Regas or a full aircon service?",
        blocks: [
          {
            type: "p",
            text: "A regas replaces the gas. A full aircon service usually adds more checks and parts, such as the drier and the cabin filter. Our guide [Car aircon service or regas: what's the difference?](/guides/aircon-service-vs-regas/) explains what each one covers.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does a new car need a regas?",
        a: "Not straight away. Even a new system loses a little gas each year, so most carmakers suggest a regas about every two years. If a new car's aircon stops being cold quickly, that's a fault worth taking up with the dealer.",
      },
      {
        q: "Can I regas once a year to be safe?",
        a: "You can, but it isn't needed if the aircon is still cold. Regassing on a schedule won't fix a leak, and it's better to have the system checked if the cold fades quickly.",
      },
      {
        q: "How much does a regas cost?",
        a: "We regas with R134a, and a standard R134a regas starts from $30. Send us your car's make, model, year and location for a quote.",
      },
    ],
    related: [
      { href: "/services/car-aircon-regas/", label: "R134a aircon regas" },
      { href: "/pricing/", label: "Regas prices" },
      { href: "/services/aircon-leak-repairs/", label: "Gas leak repairs" },
      { href: "/guides/aircon-service-vs-regas/", label: "Aircon service or regas?" },
    ],
    cta: {
      title: "Due a regas?",
      text: "A standard R134a regas starts from $30. We come to your home, office or wherever your car is parked in Harare.",
      message: "Hi ProRegas, I'd like to book a car aircon regas. My car is a ",
    },
    sources: [src.aaRegas, src.hellaAc, src.behrCompact, src.whatCar],
  },

  // 9. "how does car aircon work"
  {
    slug: "how-car-aircon-works",
    label: "How car aircon works",
    h1: "How does car aircon work? A plain-English guide",
    metaTitle: "How does car aircon work? A plain-English guide",
    metaDescription:
      "How your car's aircon makes cold air: the compressor, condenser, drier, expansion valve and evaporator explained simply, and what goes wrong with each part.",
    intro:
      "Car aircon moves heat out of the car rather than making cold. A compressor squeezes a special gas so it gets hot, the condenser at the front lets that heat out, and the gas then expands in the evaporator behind the dashboard, soaking up heat from the air blowing into the car. The same process dries the air, which is why aircon clears misted windows.",
    published,
    sections: [
      {
        heading: "The idea in one sentence",
        blocks: [
          {
            type: "p",
            text: "Your aircon picks heat up inside the car and dumps it outside, using a gas that boils at a very low temperature. Gas and oil go round a closed loop of pipes and hoses, driven by the compressor.[^hella-ac]",
          },
        ],
      },
      {
        heading: "The five main parts",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Compressor", text: "Driven by the engine through a belt on most cars, it draws in low-pressure gas and squeezes it into a hot, high-pressure gas. Some of its oil travels round the system with the gas.[^behr-compact] Some hybrids and electric cars have an electric compressor instead." },
              { title: "Condenser", text: "It sits at the front of the car, usually in front of the engine radiator. The hot gas gives off its heat to the outside air through the condenser's pipes and thin fins, and turns into a liquid. A fan helps when the car is moving slowly.[^behr-compact]" },
              { title: "Drier (or accumulator)", text: "A filter that takes moisture and dirt out of the gas.[^behr-compact] HELLA says it should be replaced whenever the system is opened.[^hella-ac]" },
              { title: "Expansion valve (or orifice tube)", text: "A small valve that lets the liquid into the evaporator a little at a time. It divides the high-pressure side of the system from the low-pressure side.[^behr-compact]" },
              { title: "Evaporator", text: "A small radiator behind the dashboard. Here the liquid expands and boils back into a gas, soaking up heat from the air the blower fan pushes through it. The cooled air comes out of your vents.[^behr-compact]" },
            ],
          },
          {
            type: "p",
            text: "The gas then flows back to the compressor and the loop starts again. When you switch the aircon off, the compressor stops pumping (or, on compressors without a clutch, works at a minimum), and the fan simply blows outside air.[^no-clutch]",
          },
        ],
      },
      {
        heading: "Why does the aircon dry the air?",
        blocks: [
          {
            type: "p",
            text: "The evaporator is very cold, so the water in the air condenses on its fins, just like water on the outside of a cold drink. HELLA notes this condensation on the evaporator.[^hella-ac] The water drips out under the car through a drain tube. That's why there's a small puddle under a car after the aircon has been on, and why the aircon clears misted windows so well. See [How to demist your car windows fast](/guides/demist-car-windows/).",
          },
        ],
      },
      {
        heading: "Which gas is inside?",
        blocks: [
          {
            type: "p",
            text: "Most cars use one of two gases: R134a or the newer R1234yf. They can't be mixed and each needs its own equipment. Our guide [Which aircon gas does my car use?](/which-aircon-gas/) shows how to check yours.",
          },
        ],
      },
      {
        heading: "What goes wrong with each part?",
        blocks: [
          {
            type: "table",
            caption: "Common faults in each aircon part",
            head: ["Part", "Common faults", "Our page"],
            rows: [
              ["Gas", "Slow loss through hoses and seals, or a leak", "[Regas](/services/car-aircon-regas/), [leak repairs](/services/aircon-leak-repairs/)"],
              ["Compressor and clutch", "Clutch not engaging, worn bearing, internal wear", "[Compressor repairs](/services/aircon-compressor-repairs/)"],
              ["Condenser", "Clogged with dirt, stone damage, leaks", "[Condenser and evaporator](/services/condenser-evaporator-repairs/)"],
              ["Evaporator", "Musty smells, icing up, leaks", "[Condenser and evaporator](/services/condenser-evaporator-repairs/)"],
              ["Fans and electrics", "Blower or cooling fan not working, fuses, relays, pressure switches", "[Electrical and fan faults](/services/aircon-electrical-fan-faults/)"],
              ["Cabin filter", "Clogged with dust, weak airflow", "[Cabin filter checks](/services/cabin-filter-replacement/)"],
            ],
          },
          {
            type: "p",
            text: "HELLA says up to 10% of the gas can escape each year, even from a new system, which is the main reason aircon slowly loses its cold.[^hella-ac] The pressure switches protect the system by switching the compressor off if the pressure is too low or too high.[^pressure-switch]",
          },
        ],
      },
      {
        heading: "How do you keep it working?",
        blocks: [
          {
            type: "ul",
            items: [
              "Run the aircon about once a week, even when it's cool.[^whatcar]",
              "Change the cabin filter at every service or once a year, more often on dusty roads.",
              "Have it checked every year and serviced about every two years, as HELLA suggests.[^hella-ac]",
              "Get a fading or noisy aircon looked at early, before a small fault damages the compressor.",
            ],
          },
          {
            type: "p",
            text: "Our guide [How to look after your car aircon](/guides/car-aircon-maintenance-tips/) has more tips.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does car aircon use up the gas?",
        a: "No. The gas goes round a sealed loop and is used again and again. It only needs topping up when some has escaped, slowly over the years or quickly through a leak.",
      },
      {
        q: "Does the heater use the aircon?",
        a: "No. The heater uses heat from the engine's coolant. But on many cars the aircon can run at the same time as the heater, to dry the air and clear misted windows.",
      },
      {
        q: "Why does the engine feel slower with the aircon on?",
        a: "On most petrol and diesel cars the compressor is driven by the engine's belt, so the engine has a little more work to do when the aircon is on. You may notice it most in small engines.",
      },
    ],
    related: [
      { href: "/which-aircon-gas/", label: "Which aircon gas does my car use?" },
      { href: "/services/", label: "Our car aircon services" },
      { href: "/guides/car-aircon-not-cold/", label: "Car aircon not blowing cold air?" },
      { href: "/guides/does-car-aircon-use-more-fuel/", label: "Does car aircon use more fuel?" },
    ],
    cta: {
      title: "Something not working?",
      text: "Tell us what your aircon is doing and your car's make, model and year. We come to you anywhere in Harare.",
      message: "Hi ProRegas, I have a question about my car aircon. My car is a ",
    },
    sources: [src.hellaAc, src.behrCompact, src.noClutch, src.pressureSwitch, src.whatCar],
  },

  // 10. "car aircon service vs regas"
  {
    slug: "aircon-service-vs-regas",
    label: "Aircon service or regas?",
    h1: "Car aircon service or regas: what's the difference?",
    metaTitle: "Car aircon service vs regas: the difference",
    metaDescription:
      "A regas replaces the aircon gas; a full aircon service also checks parts like the drier, filter and seals. What each covers, and which one your car needs.",
    intro:
      "A regas takes the old gas and oil out of your aircon and puts back the right amount of fresh gas and oil. A full aircon service usually adds more: a leak test, a new drier, a new cabin filter and cleaning the evaporator. A car with a cold aircon that has simply faded over the years often needs just a regas.",
    published,
    sections: [
      {
        heading: "What is a regas?",
        blocks: [
          {
            type: "p",
            text: "The AA describes a regas as the technician safely removing the old refrigerant and lubricant and replacing them with fresh gas and lubricant, with a leak test if the gas pressure was low.[^aa-regas] Behr Hella describes the same steps from the workshop side: check for leaks, pull a vacuum for about 30 minutes to remove moisture, then fill the carmaker's amount of gas with the right oil, and check the pressures.[^behr-compact]",
          },
        ],
      },
      {
        heading: "What does a full aircon service add?",
        blocks: [
          {
            type: "p",
            text: "HELLA splits aircon maintenance into two levels.[^hella-ac]",
          },
          {
            type: "table",
            caption: "Aircon check and aircon service, as HELLA describes them",
            head: ["", "Aircon check (every 12 months)", "Aircon service (every 2 years)"],
            rows: [
              ["Look over the system", "Yes", "Yes"],
              ["Test how well it works and cools", "Yes", "Yes"],
              ["New cabin filter", "Yes", "Yes"],
              ["Replace the gas", "No", "Yes"],
              ["Replace the drier", "No", "Yes"],
              ["Leak test", "No", "Yes"],
            ],
          },
          {
            type: "p",
            text: "Behr Hella's version of the yearly check also includes disinfecting the evaporator if needed.[^behr-compact] The AA notes that a more expensive aircon service is often decontaminated as well, and that many ordinary car services don't cover the aircon at all, so you may need to book it separately.[^aa-regas]",
          },
        ],
      },
      {
        heading: "Side by side",
        blocks: [
          {
            type: "table",
            caption: "Regas compared with a full aircon service",
            head: ["", "Regas", "Full aircon service"],
            rows: [
              ["Fixes", "Low gas", "Low gas, plus worn filter and drier, smells"],
              ["Gas and oil replaced", "Yes", "Yes"],
              ["Leak test", "If the system was low", "Yes"],
              ["Drier replaced", "Not usually", "Yes"],
              ["Cabin filter", "Not usually", "Yes"],
              ["Evaporator cleaned", "Not usually", "Often"],
            ],
          },
          {
            type: "p",
            text: "Exactly what's included varies between workshops, so it's always worth asking what you're paying for.",
          },
        ],
      },
      {
        heading: "Which one does your car need?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Cold has faded slowly over a year or two:** a regas is usually enough. See [R134a aircon regas](/services/car-aircon-regas/).",
              "**Musty smell or weak airflow:** the cabin filter and evaporator need attention, which a regas doesn't cover. See [cabin filter checks](/services/cabin-filter-replacement/) and [Why does my car aircon smell?](/guides/car-aircon-smell/)",
              "**Cold fades within months:** there's a leak. See [gas leak repairs](/services/aircon-leak-repairs/).",
              "**No cold at all, or noises:** start with a check, not gas. See [aircon check-ups](/services/aircon-check-ups/).",
              "**You've just bought a used car:** a check, and a new cabin filter, is a good start. See [How to check the aircon before you buy a used car](/guides/check-aircon-before-buying-used-car/).",
            ],
          },
        ],
      },
      {
        heading: "What we offer",
        blocks: [
          {
            type: "p",
            text: "We regas with R134a, and a standard R134a regas starts from $30. We also check and replace cabin filters, repair gas leaks, replace compressors and condensers, and fix electrical and fan faults. We come to your home, office or wherever your car is parked in Harare. Tell us what your aircon is doing and we'll tell you what it needs. See all our [car aircon services](/services/) and [prices](/pricing/).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I have an aircon service?",
        a: "HELLA suggests an aircon check every year and a full service every two years. The AA says most carmakers recommend a regas about every two years.",
      },
      {
        q: "Does my car's normal service include the aircon?",
        a: "Often not. The AA says many car services don't cover the aircon system, so check what your service includes.",
      },
      {
        q: "Is a regas enough if my aircon smells?",
        a: "No. The smell comes from the evaporator or an old cabin filter, not the gas. A new filter, and cleaning the evaporator if needed, deals with it.",
      },
    ],
    related: [
      { href: "/services/car-aircon-regas/", label: "R134a aircon regas" },
      { href: "/services/aircon-check-ups/", label: "Aircon check-ups" },
      { href: "/guides/how-often-regas-car-aircon/", label: "How often should you regas?" },
      { href: "/pricing/", label: "Pricing" },
    ],
    cta: {
      title: "Not sure which you need?",
      text: "Tell us what your aircon is doing and your car's make, model and year. We come to you anywhere in Harare.",
      message: "Hi ProRegas, I'm not sure if my car needs a regas or an aircon service. My car is a ",
    },
    sources: [src.aaRegas, src.behrCompact, src.hellaAc],
  },
)
