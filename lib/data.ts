// =============================================================================
// SINGLE SOURCE OF TRUTH for the whole site (v2, London).
// Edit values here; every section reads from this file. No hardcoded trip facts
// in components. Every price traces to a source named next to it (see PLAN.md).
// =============================================================================

// -----------------------------------------------------------------------------
// TRIP CONFIG
// The wedding is Satwik & Melissa, JUNE 24-27, 2027, Lake Placid NY (melwik.com).
// The weekend moved on 2026-12-28 to Fri May 21 - Mon May 24 2027: the Quilon dinner
// on Fri May 21 (confirmed) and Spurs vs Man United on Sun May 23 (booked for 14).
// -----------------------------------------------------------------------------
export const TRIP = {
  guestOfHonor: "Satwik",
  organizer: "Vignan, the best man",
  city: "London",
  year: 2027,
  dates: "Fri May 21 - Mon May 24, 2027",
  nights: 3,
  weddingDate: "June 24-27, 2027",
  // The hero countdown ticks to this: the Quilon dinner, 7pm London time (BST).
  start: "2027-05-21T19:00:00+01:00",
} as const;

// -----------------------------------------------------------------------------
// THE UNAVOIDABLE COSTS -- everyone pays these. Per person, USD.
// Sources: Google Flights for May 20-24 2027 (pulled 2026-12-28). The hotel range is
// still the Nov 19 pull for May 22-25, FX 1 GBP = 1.309 USD (Alpha Vantage). Re-pull it
// when the hotel is picked. Food and night out are Oct 29 ballparks.
// -----------------------------------------------------------------------------
export type CostLine = { item: string; low: number; high: number; note: string; source: string };

export const COSTS: CostLine[] = [
  {
    item: "Hotel, 3 nights",
    low: 250,
    high: 475,
    note: "Check in on Fri May 21 and check out on Mon May 24. The hotel is not yet selected. The estimate is for two guests in each room.",
    source: "Hotel booking sites, refundable rate for two guests, sampled for May 22-25 (pulled 2026-11-19)",
  },
  {
    item: "Round-trip flight",
    low: 910,
    high: 1030,
    note: "Round trip from New York or Boston to London. Leave on the evening of Thu May 20, land on the morning of Fri May 21, and return on Mon May 24.",
    source: "Google Flights, cheapest economy nonstop EWR $910, BOS $980, JFK $1,028, May 20-24 (pulled 2026-12-28)",
  },
  {
    item: "Food + casual drinks",
    low: 250,
    high: 250,
    note: "Meals and casual drinks for four days. This estimate excludes the two main events.",
    source: "Ballpark from BudgetYourTrip and Numbeo London prices (2026-10-29)",
  },
  {
    item: "Big night out",
    low: 250,
    high: 250,
    note: "One night at a club with a group table and drinks. The club is not yet confirmed.",
    source: "Ballpark from Vignan for a club table and drinks (2026-10-29)",
  },
];

// "~$400" for a single figure, "~$715-870" for a range.
export function formatUsd(low: number, high: number): string {
  const f = (n: number) => `$${n.toLocaleString("en-US")}`;
  return low === high ? `~${f(low)}` : `~${f(low)}-${high.toLocaleString("en-US")}`;
}

export const COST_TOTAL = {
  low: COSTS.reduce((sum, c) => sum + c.low, 0),
  high: COSTS.reduce((sum, c) => sum + c.high, 0),
};

export const COST_FOOTNOTE =
  "All figures are ballpark estimates per person. They exclude the Spurs match and the Quilon dinner. Prices change, so check the current rates when you book.";

// -----------------------------------------------------------------------------
// THE BIG TWO -- both reserved. Guests confirm each one in the private form.
// -----------------------------------------------------------------------------
export type BigEvent = {
  id: "spurs" | "dinner";
  name: string;
  when: string;
  price: string;
  priceUsd: string; // rough conversion. Spurs at 1 GBP = 1.309 USD (Alpha Vantage, 2026-11-20 00:21 UTC)
  priceNote: string;
  includes: string[];
  source: string;
};

export const BIG_TWO: BigEvent[] = [
  {
    id: "spurs",
    name: "Spurs vs Manchester United, Premium Seats",
    when: "Sun May 23, Tottenham Hotspur Stadium",
    price: "£449",
    priceUsd: "~$590",
    priceNote: "per person. The seats are booked. The broadcasters can still move the date or the time of the match.",
    includes: [
      "Padded seats together in Block 002, next to the touchline",
      "Access to the Premium lounges and bars for up to 3 hours before kickoff and up to 2 hours after the match",
      "Light food before the match and one drink at half-time",
      "Other drinks are available to buy at the Premium bars",
    ],
    source: "THFC Premium Seats price list, category A+ (Premium Sales email, 2026-10-29). The fixture date is from third-party listings",
  },
  {
    id: "dinner",
    name: "Quilon, private dining room",
    when: "Fri May 21, 7-10pm, St James's",
    price: "£215",
    priceUsd: "~$275", // 1 GBP = 1.277 USD (Alpha Vantage, 2026-12-28)
    priceNote: "per person. The price includes food, drinks, and service.",
    includes: [
      "The main dinner of the weekend, in honor of Satwik",
      "A private dining room for the group",
      "Southwest Indian coastal food",
    ],
    source: "Price and reservation confirmed by Quilon (reported by Vignan, 2026-12-28)",
  },
];

// -----------------------------------------------------------------------------
// THE WEEKEND -- day-by-day sketch. Only fixed items are named; the rest is TBD.
// -----------------------------------------------------------------------------
export type Day = { day: string; date: string; title: string; blurb: string };

export const DAYS: Day[] = [
  { day: "Fri", date: "May 21", title: "Arrival and Quilon dinner", blurb: "Guests land in the morning and check in at the hotel. The group dinner is from 7pm to 10pm at Quilon in St James's." },
  { day: "Sat", date: "May 22", title: "Night out", blurb: "The group goes out in the evening. The daytime activity and the venues are not yet confirmed." },
  { day: "Sun", date: "May 23", title: "Spurs vs Manchester United", blurb: "Premium lounge access before and after the match. The broadcasters set the kickoff time later." },
  { day: "Mon", date: "May 24", title: "Departure", blurb: "Guests check out and fly home. Guests can extend their stay." },
];

// -----------------------------------------------------------------------------
// THE CREW -- Satwik's side of the wedding party, per melwik.com.
// Their weekend attendance (in / maybe / out) shows publicly once they answer.
// Their Spurs / dinner opt-ins NEVER show on the site.
// -----------------------------------------------------------------------------
export type Guest = { name: string; role: string; locked?: boolean };

export const CREW: Guest[] = [
  { name: "Satwik", role: "Groom", locked: true },
  { name: "Vignan Kamarthi", role: "Best man", locked: true },
  { name: "Cobi Frongillo", role: "Officiant and groomsman" },
  { name: "Alfonso Cervera", role: "Groomsman" },
  { name: "Matthew Coscarella", role: "Groomsman" },
  { name: "Joseph Demello", role: "Groomsman" },
  { name: "Aiman Ginawi", role: "Groomsman" },
  { name: "Ajay Gupta", role: "Groomsman" },
  { name: "Jared Kahn", role: "Groomsman" },
  { name: "Josh Raj", role: "Groomsman" },
  { name: "Neil Reddy", role: "Groomsman" },
  { name: "Isabella St. Arnault", role: "Groomsman" },
  { name: "Matthew Tong", role: "Groomsman" },
  { name: "Kento Yamamoto", role: "Groomsman" },
];

// -----------------------------------------------------------------------------
// FAQ
// -----------------------------------------------------------------------------
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  { q: "When do I need to fly?", a: "Leave the United States by the evening of Thu May 20, so that you land on the morning of Fri May 21. A flight that leaves on Friday evening misses the dinner. Return on Mon May 24. Please plan to take Friday and Monday off work." },
  { q: "What does the Spurs price include?", a: "The price includes your seat, lounge access before and after the match, light food before the match, and one drink at half-time. Other drinks cost extra." },
  { q: "How much is the Quilon dinner?", a: "The price is £215 (~$275) per person. It includes food, drinks, and service." },
  { q: "How do I book the hotel?", a: "The hotel is not yet selected. The group will stay in one West End hotel, and Vignan will share the name. Each guest then books their own room for Fri May 21 to Mon May 24." },
  { q: "Why should I book the hotel early?", a: "The FA Cup final is at Wembley on Sat May 22, so many visitors are in London that night. Rooms can sell out. Please book as soon as Vignan shares the hotel." },
  { q: "What if I can no longer attend?", a: "Submit the form with your response, and contact Vignan. The seats and the dinner are reserved for the group." },
];
