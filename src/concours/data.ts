// Content for the Concours de Formes case study. Every dated or numeric claim carries its source.
export const asset = (f: string) => `${import.meta.env.BASE_URL}concours/${f}`;

export const FILM_ID = "6uw1hpW63Cg";

export const GLANCE = [
  { k: "What", v: "A co-created Cartier × Mercedes-Maybach collaboration, launched through a three-act pop-up: a filmed convoy, a public exhibit and an invite-only salon." },
  { k: "Why", v: "The two houses share a design language and a clientele. Each wins clients of the other, and one shared object makes the pairing tangible." },
  { k: "Where, when", v: "New York, Frieze week, 12–16 May 2027. Paris (October 2027) and Milan (April 2028) follow only if New York meets its targets." },
  { k: "How", v: "A one-off Maybach SL 680 with a Cartier Roadster set into its dashboard, shown in five rooms that pair the two houses’ design codes." },
  { k: "Status", v: "A Parsons class project, rebuilt as a portfolio case study. Concept work, not commissioned by either brand." },
];

export type Event = { y: number; side: "cartier" | "maybach" | "both"; title: string; text: string; src: string; img?: string; key?: boolean };
export const TIMELINE: Event[] = [
  { y: 1900, side: "maybach", title: "The first Mercedes", text: "Wilhelm Maybach designs the first Mercedes, a 35 PS car finished on 22 November 1900.", src: "Mercedes-Benz Group" },
  { y: 1904, side: "cartier", title: "The Santos", text: "Cartier makes a wristwatch for the aviator Alberto Santos-Dumont.", src: "Cartier" },
  { y: 1907, side: "cartier", title: "A clock for the dashboard", text: "Cartier makes a car dashboard clock with a thermometer and barometer, described as one of the first pieces of horology the house produced.", src: "Sotheby’s Geneva, 2014, lot 94", key: true },
  { y: 1909, side: "both", title: "The shared year", text: "Cartier opens in New York at 712 Fifth Avenue. The same year, Wilhelm and Karl Maybach found the company that became Maybach, on 23 March.", src: "Cartier; Mercedes-Benz Group", key: true },
  { y: 1917, side: "cartier", title: "653 Fifth Avenue and the Tank", text: "Pierre Cartier acquires the Fifth Avenue mansion for a pearl necklace plus $100. The Tank, inspired by the Renault FT tank, appears.", src: "Cartier; Time+Tide" },
  { y: 1921, side: "maybach", title: "The first Maybach car", text: "The W3, the first car to carry the Maybach name.", src: "Mercedes-Benz Group" },
  { y: 1985, side: "cartier", title: "Polo on snow", text: "The Cartier Polo World Cup on Snow is inaugurated on the frozen lake at St. Moritz.", src: "Worldtempus" },
  { y: 1995, side: "cartier", title: "Style et Luxe", text: "The Cartier Style et Luxe concours begins at the Goodwood Festival of Speed.", src: "Goodwood" },
  { y: 2002, side: "cartier", title: "The Roadster", text: "Cartier launches the Roadster: a tonneau case, a speedometer-style dial and a headlamp-like date lens, said to be partly inspired by the 1950s Porsche 356.", src: "Worldtempus; National Jeweler", img: "roadster-close.webp", key: true },
  { y: 2003, side: "both", title: "They meet in St. Moritz", text: "Maybach fields its own team at the Cartier Polo World Cup on Snow and presents the Maybach 57 and 62 there. Team Maybach finishes third, behind the Cartier Polo Team.", src: "Classic Driver", img: "stmoritz.webp", key: true },
  { y: 2022, side: "maybach", title: "Editions of 150", text: "Maybach by Virgil Abloh and the S-Class Haute Voiture: two S 680 editions, each limited to 150 units.", src: "MBUSA media; Mercedes-Benz Canada media" },
  { y: 2026, side: "cartier", title: "The Roadster returns", text: "Cartier relaunches the Roadster at Watches & Wonders in steel, two-tone and yellow gold.", src: "National Jeweler, 16 April 2026" },
];

export const STATS = [
  { n: 60, suffix: "%+", text: "of respondents buy their watches in store." },
  { n: 51, suffix: "%", text: "cite trying watches on as the main reason to buy in store." },
  { n: 44, suffix: "%", text: "value the advice and personal interaction they get there." },
];

export const PAIRS = [
  { id: "a", car: "Headlamp", watch: "Date lens", note: "Domed glass on both: one lights the road, one enlarges the date." },
  { id: "b", car: "Speedometer", watch: "Dial track", note: "The railway track follows the case, as the gauge follows its bezel." },
  { id: "c", car: "Wheel hub", watch: "Crown", note: "Both are gripped and turned: a knurled grip and a tapered nose." },
  { id: "d", car: "Body rivet", watch: "Case screw", note: "Fixings left visible on purpose, so the build shows on the surface." },
];

export const HOTSPOTS = [
  { x: 50.5, y: 49, t: "Dash cradle", d: "A jewelled mount in the dashboard holds a Cartier Roadster. The owner lifts it out and wears it." },
  { x: 47, y: 28, t: "Interior codes", d: "Stitching that traces the tonneau curve; brushed rivets along the dash." },
  { x: 88, y: 55, t: "Quilted panel", d: "Diamond quilting in the cream leather of the cabin, on the passenger side of the dashboard." },
  { x: 50, y: 66, t: "Light", d: "Two ambient presets, Rouge Cartier and Champagne. The empty cradle stays lit." },
  { x: 25, y: 32, t: "Instruments", d: "Roman numerals and sword hands carried into the car’s instruments, so dial and gauge read as one family." },
];
export const CAR_SPEC = [
  ["Paired watch", "A numbered Roadster in the car’s two-tone, engraved with the car’s build number."],
  ["Glovebox", "Lined in Cartier red with a gold-tooled border, like the red box."],
  ["Edition", "One show car, then 25 client cars, each with its paired watch."],
];

export const ROOMS = [
  { n: "0", name: "Façade and arrival", line: "Two houses, one door.", text: "The Concours Car seen through the glass; the convoy ends here on opening night.", img: "window.webp", min: 3 },
  { n: "I", name: "Parallel Lives", line: "They grew up together.", text: "A heritage wall: the 1907 clock, 1909 in New York, the Roadster, St. Moritz 2003.", img: "vitrine.webp", min: 4 },
  { n: "II", name: "The Comparison Spine", line: "They share one language.", text: "Car parts beside watch parts, at full scale and at hand height.", img: "spine-visitor.webp", min: 5 },
  { n: "III", name: "The Concours Car", line: "They made one together.", text: "The one-off SL 680, the dash cradle and a dial you can turn.", img: "rotary.webp", min: 5 },
  { n: "IV", name: "The Fitting Bar", line: "Now make it yours.", text: "Try on a Roadster; book a boutique consultation or a Maybach drive.", img: "fitting.webp", min: 3 },
];

export const SIGNAGE = [
  { d: "20 m", label: "Across the street", msg: "CARTIER × MERCEDES-MAYBACH · CONCOURS DE FORMES", size: 1 },
  { d: "5 m", label: "At the window", msg: "Made for each other since 1909. Free entry, timed tickets.", size: 2 },
  { d: "1 m", label: "Beside an exhibit", msg: "Headlamp × date lens: domed glass on both. One lights the road, one enlarges the date.", size: 3 },
  { d: "In hand", label: "The booking card", msg: "Your fitting, Room IV. Scan to choose a time; a Cartier specialist will meet you.", size: 4 },
];

export const ROLLOUT = [
  { date: "31 Jan 2027", t: "Gate 1", d: "Mercedes-Benz and Richemont clear the IWC question; MANUFAKTUR lead time; budget split. Fallback: May 2028.", gate: true, m: 2 },
  { date: "16 Apr 2027", t: "Gate 2", d: "Venue signed, permits filed, edition designs approved.", gate: true, m: 4.5 },
  { date: "12–16 May 2027", t: "New York", d: "Frieze week. Convoy, six-day exhibit, three salon evenings.", gate: false, m: 5.4 },
  { date: "30 Jun 2027", t: "Gate 3", d: "Paris goes ahead only if consultations and edition reservations hit target.", gate: true, m: 7 },
  { date: "22–24 Oct 2027", t: "Paris", d: "Art Basel Paris week, Grand Palais.", gate: false, m: 10.8 },
  { date: "April 2028", t: "Milan", d: "Milan Design Week; dates to confirm. Decided after Paris.", gate: false, m: 16.5 },
];

export const BUDGET = [
  { line: "Venue, about 4,000 sq ft, 10 days", lo: 17, hi: 77, basis: "Storefront short-term rates to CBRE lease-equivalent", type: "Sourced range" },
  { line: "Fit-out and fabrication", lo: 700, hi: 1200, basis: "Cushman & Wakefield NYC fit-out $181/sq ft × 4,000; luxury finish may run higher", type: "Sourced rate + assumption" },
  { line: "Hosts and security", lo: 25, hi: 40, basis: "BLS NYC-metro wages, 75th percentile, doubled for agency margin", type: "Sourced + assumption" },
  { line: "Convoy and film production", lo: 150, hi: 300, basis: "Crew, cars, police liaison, edit", type: "Assumption" },
  { line: "Salon evenings (three)", lo: 60, hi: 150, basis: "Catering, music, hospitality", type: "Assumption" },
  { line: "Paid media", lo: 100, hi: 250, basis: "Geo-targeted social in art week", type: "Assumption" },
  { line: "Insurance, research, concept test", lo: 50, hi: 100, basis: "Broker and agency estimates", type: "Assumption" },
  { line: "Contingency, 15%", lo: 165, hi: 318, basis: "Planning rule", type: "Assumption" },
];

export const WATCHES = [
  { name: "Roadster, medium, steel", price: 9300 },
  { name: "Roadster, large, steel", price: 10200 },
  { name: "Roadster, large, two-tone", price: 20000 },
  { name: "Roadster, large, yellow gold", price: 57000 },
];
export const MARGINS = [
  { name: "Richemont group gross margin", v: 0.644 },
  { name: "Jewellery Maisons operating margin", v: 0.305 },
];

export const FAQ = [
  { q: "Can you drive a convoy through Manhattan?", a: "Yes, with an NYPD parade permit for the procession. The NYPD encourages applications at least 10 days ahead; within 10 days you apply at the local precinct.", s: "Verified" },
  { q: "Can you film it?", a: "Yes. NYC film permits are free and include police assistance; driving shots with camera rigs and holding traffic need extra authorisation.", s: "Verified" },
  { q: "Can a car go into a shop?", a: "Yes, subject to a site survey and the FDNY rule on vehicles in buildings, 3 RCNY §314-01.", s: "Verified" },
  { q: "Can MANUFAKTUR build a one-off in time?", a: "Unknown. Maybach’s 150-unit editions show the bespoke capability; the lead time must come from Maybach.", s: "Open" },
  { q: "Is a watch in a dashboard safe and legal?", a: "Bentley fitted a Breitling tourbillon dash clock with a built-in winder in 2015. A removable watch is a different case and needs Mercedes-Benz engineering sign-off.", s: "Open" },
  { q: "Does IWC’s Mercedes-AMG partnership block this?", a: "IWC’s partner, since 2004, is Mercedes-AMG. Maybach is a separate sub-brand, but Mercedes-Benz must clear it, and Richemont owns both Cartier and IWC.", s: "Open, Gate 1" },
  { q: "What if the one-off car isn’t ready?", a: "Show the edition as a design model and drawings, and deliver the cars later.", s: "Risk response" },
  { q: "Won’t it read as just another car show in May?", a: "Lexus and Rolls-Royce already use New York’s May design week. Every room here pairs both houses, and the salon is invitation only.", s: "Risk response" },
];

export const SHEETS = [
  { f: "sheet-form-study.webp", t: "Sheet 01 · Form study", d: "Case front, crown-side profile and a roadster side elevation share one flank curve; option B of three was chosen." },
  { f: "sheet-pairs.webp", t: "Sheet 02 · Four pairs", d: "Each pair in view and section: a car part beside the watch part it echoes." },
  { f: "sheet-cradle.webp", t: "Sheet 03 · Dash cradle", d: "Five options, four rejected; the chosen cradle in view, section and parts; the sequence from car to wrist." },
  { f: "sheet-plan.webp", t: "Sheet 04 · Plan", d: "Five rooms, the line of sight from the street, and planned minutes per room." },
  { f: "sheet-route.webp", t: "Sheet 05 · Convoy route", d: "Fifth Avenue to the West Side, with proposed camera positions." },
];

export const SOURCES = [
  ["Heritage and product", ["Sotheby’s, Important Watches, Geneva 2014, lot 94: Cartier car dashboard clock, c. 1907", "Cartier, New York history; Mercedes-Benz Group, Maybach tradition pages (1900, 1909, 1918, 1921)", "National Jeweler, “Cartier Brings Back the Roadster”, 16 April 2026", "Worldtempus, “Cartier Roadster: The Return of a Road Warrior”; Cartier Polo World Cup on Snow", "Classic Driver, “Maybach and the St Moritz Cartier Polo World Cup on Snow 2003”", "Time+Tide, Roadster dimensions and Tank history"]],
  ["Partnerships", ["CNBC, Bentley’s Breitling dash clock, 18 September 2015", "Mercedes-Benz Media, IWC × Mercedes-AMG since 2004", "MBUSA media, Maybach by Virgil Abloh, 5 April 2022; Mercedes-Benz Canada media, S-Class Haute Voiture, December 2022", "Richemont, group history (IWC acquired 2000)"]],
  ["Permits, places and events", ["NYPD, permits (parade permits); NYC Mayor’s Office of Media and Entertainment, film permits", "FDNY, 3 RCNY §314-01", "Mercedes-Benz Group careers, Mercedes-Benz of Manhattan: 770 11th Avenue, between 53rd and 54th Streets", "Frieze New York 2027; Art Basel Paris 2027; Salone del Mobile.Milano"]],
  ["Business", ["Deloitte Swiss Watch Industry Study 2025 (8 October 2025)", "Richemont FY26 results, 22 May 2026 (64.4% group gross margin; 30.5% Jewellery Maisons operating margin)", "Storefront; CBRE Q3 2026; Cushman & Wakefield Q3 2026; BLS OEWS 2025 via O*NET", "Mercedes-Benz USA, SL 680 MY2027 pricing; Watch Advice and Maxim, Roadster US prices 2026"]],
] as const;
