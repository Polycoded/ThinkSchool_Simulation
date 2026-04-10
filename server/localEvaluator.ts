// Local fallback evaluator — runs when no Gemini API key is available.
// Covers all meaningful synergy combinations for all 3 phases with
// pre-scripted feedback grounded in Ambani principles.

interface EvalResult {
  anti_hint: string;
  brutal_feedback: string;
  runway_impact: number;
  control_impact: number;
  moat_impact: number;
  passed_phase: boolean;
}

// Ambani synergy combos per phase
const OPTIMAL: Record<number, [string, string, string]> = {
  1: ["Loss-Leader (₹0/kg)", "Individual Farmers", "Subsidize Contracts"],
  2: ["Direct-to-Retail", "Build Green-EV Fleet", "Digital Credit Lock-in"],
  3: ["Liquidate to VC", "Data & Financing Platform", "Infrastructure Pivot"],
};

type PhaseResponses = Record<string, EvalResult>;

const PHASE_1_RESPONSES: PhaseResponses = {
  // --- OPTIMAL ---
  "Loss-Leader (₹0/kg)|Individual Farmers|Subsidize Contracts": {
    anti_hint: "You lost money on storage the same way Dhirubhai lost money on cardamom — deliberately.",
    brutal_feedback: "This is the exact Ambani play: sacrifice margin to buy aggregation rights. You now own the behavioral data of 500+ farmers — yield cycles, pricing floors, harvest timing. Every competitor who enters Vellore later will either buy this from you or operate blind. The ₹20L you burned on electricity is not a loss. It is the price of a monopoly.",
    runway_impact: -18,
    control_impact: 32,
    moat_impact: 25,
    passed_phase: true,
  },
  // --- STRONG PARTIAL ---
  "Loss-Leader (₹0/kg)|Individual Farmers|Preserve Cash": {
    anti_hint: "You got the farmers but you're rationing the relationship — Dhirubhai never did that.",
    brutal_feedback: "Free storage without subsidizing contracts gets you farmer volume but zero lock-in. They will leave for the next operator who offers them a rupee more. You've built a crowded room with no doors. Preserving cash when you should be deepening farmer dependency is a middle-ground mistake — it gets you neither safety nor leverage.",
    runway_impact: -10,
    control_impact: 18,
    moat_impact: 8,
    passed_phase: false,
  },
  "Loss-Leader (₹0/kg)|Individual Farmers|Build More Sheds": {
    anti_hint: "More steel, same people — you built capacity before you built loyalty.",
    brutal_feedback: "Building sheds before locking in farmers is infrastructure without demand. You now have 2x the cold storage and the same trust deficit with farmers. Capital rotation means putting money where it multiplies fastest — right now that's farmer relationships, not square footage.",
    runway_impact: -28,
    control_impact: 14,
    moat_impact: 6,
    passed_phase: false,
  },
  "Loss-Leader (₹0/kg)|Mandi Agents|Subsidize Contracts": {
    anti_hint: "You subsidized the very people whose interests are opposed to your farmers — Dhirubhai would never arm his adversary.",
    brutal_feedback: "Offering loss-leader pricing through Mandi Agents hands them the discount to pass on while they keep the relationship. You burn cash and Krishnamurthy gets the credit. Subsidizing their contracts gives them financial leverage over you. You've confused a tactic with a strategy.",
    runway_impact: -22,
    control_impact: 5,
    moat_impact: -5,
    passed_phase: false,
  },
  "Market (₹8/kg)|Individual Farmers|Subsidize Contracts": {
    anti_hint: "Reasonable pricing is forgettable — nobody becomes loyal to 'fair'.",
    brutal_feedback: "Market pricing gets you transactions, not relationships. Farmers will use you when it's convenient and leave when someone offers ₹9. Subsidizing contracts on top of market rates is expensive loyalty-buying that sends mixed signals. You needed to go all-in on the sacrifice or not at all.",
    runway_impact: -8,
    control_impact: 12,
    moat_impact: 7,
    passed_phase: false,
  },
  "Premium (₹15/kg)|Mandi Agents|Preserve Cash": {
    anti_hint: "You protected your cash and handed the market to Krishnamurthy.",
    brutal_feedback: "Premium pricing repels distressed farmers — the ones you needed most. Routing through Mandi Agents means you've outsourced the relationship to your competitor. Preserving cash when the window to capture supply is open is the worst kind of caution. Dhirubhai never confused safety with cowardice.",
    runway_impact: 5,
    control_impact: -5,
    moat_impact: -8,
    passed_phase: false,
  },
  "Premium (₹15/kg)|Corporate Buyers|Preserve Cash": {
    anti_hint: "You targeted buyers who don't have the distress-sale supply you need right now.",
    brutal_feedback: "Corporate buyers in a heatwave want volume and reliability — neither of which you have at 12% capacity. Premium pricing to corporates before you control supply is a pitch without a product. You've preserved capital but sacrificed the market timing window that won't reopen until next season.",
    runway_impact: 8,
    control_impact: -2,
    moat_impact: -3,
    passed_phase: false,
  },
};

const PHASE_2_RESPONSES: PhaseResponses = {
  // --- OPTIMAL ---
  "Direct-to-Retail|Build Green-EV Fleet|Digital Credit Lock-in": {
    anti_hint: "You didn't fight the blockade — you made it irrelevant, which is the only Ambani move.",
    brutal_feedback: "Direct-to-retail bypasses the wholesaler entirely. The EV fleet means Krishnamurthy's truck cartel has zero leverage over your logistics. Digital credit lock-in means retailers depend on your net-7 terms — they will now demand your produce because switching suppliers means losing their credit line. This is Vimal's 20,000-outlet distribution moat, rebuilt in cold chain.",
    runway_impact: -24,
    control_impact: 28,
    moat_impact: 30,
    passed_phase: true,
  },
  // --- PARTIALS ---
  "Direct-to-Retail|Build Green-EV Fleet|Pay Premium": {
    anti_hint: "You built the road but didn't lock the gate — retailers will leave when someone pays more.",
    brutal_feedback: "Direct-to-retail plus your own fleet is strong positioning, but paying premium without credit lock-in creates a buyer who is grateful, not dependent. Gratitude evaporates the moment a competitor undercuts you by 5%. Lock-in creates switching costs. You've built infrastructure without stickiness.",
    runway_impact: -26,
    control_impact: 20,
    moat_impact: 16,
    passed_phase: false,
  },
  "Direct-to-Retail|Subsidize Buyer Transport|Digital Credit Lock-in": {
    anti_hint: "You locked in buyers but left your logistics vulnerable — half a moat is still a gap.",
    brutal_feedback: "Subsidizing buyer transport instead of owning the fleet means you're dependent on third-party logistics that Krishnamurthy can still pressure. Direct-to-retail and credit lock-in are correct moves, but without owning the last mile, you've built a strong room with a weak door.",
    runway_impact: -16,
    control_impact: 18,
    moat_impact: 18,
    passed_phase: false,
  },
  "Wholesale Mandi|Beg Mandi Trucks|Pay Premium": {
    anti_hint: "You went back to the man who blocked you and offered to pay him more — that is not negotiation, it is surrender.",
    brutal_feedback: "Routing through the Wholesale Mandi after they blockaded you hands Krishnamurthy permanent leverage. Begging for trucks communicates desperation. Paying premium confirms it. You've taught your adversary that blocking you is profitable. Next time the ask will be higher and you'll have fewer options.",
    runway_impact: -12,
    control_impact: -10,
    moat_impact: -12,
    passed_phase: false,
  },
  "Wait it Out|Beg Mandi Trucks|Emotional Appeal": {
    anti_hint: "You bet on goodwill in a market where power is the only currency that clears.",
    brutal_feedback: "Waiting out a blockade when your produce has a 72-hour quality window is not patience — it is loss. Emotional appeal to truck drivers controlled by Krishnamurthy will get you nowhere; they answer to his margins, not your narrative. You lost ₹8 Lakhs in quality degradation and your cloud kitchen contracts are rerouting.",
    runway_impact: -20,
    control_impact: -8,
    moat_impact: -6,
    passed_phase: false,
  },
  "Wholesale Mandi|Build Green-EV Fleet|Digital Credit Lock-in": {
    anti_hint: "You built the infrastructure but sold through the middleman — a fleet that delivers to your enemy's terms.",
    brutal_feedback: "Building an EV fleet while routing through the Wholesale Mandi is a contradiction. The fleet is a moat asset. The Mandi is a margin leakage. You've spent capital to give Krishnamurthy a discount on a better logistics network. Either bypass him completely or don't invest in the fleet yet.",
    runway_impact: -20,
    control_impact: 10,
    moat_impact: 12,
    passed_phase: false,
  },
};

const PHASE_3_RESPONSES: PhaseResponses = {
  // --- OPTIMAL ---
  "Liquidate to VC|Data & Financing Platform|Infrastructure Pivot": {
    anti_hint: "You sold them the cardamom and kept the polyester — which is the entire point.",
    brutal_feedback: "AgroVault's ₹500 Crores can replicate your sheds in 18 months. They cannot replicate two years of farmer reliability scores, pricing floor models, and 15 retail partners locked on credit terms. You took their ₹2 Crores for depreciating steel and pivoted to an agri-fintech platform that now sells intelligence to the very company that bought your infrastructure. This is Dhirubhai's full arc: from trader to manufacturer to system.",
    runway_impact: 18,
    control_impact: 12,
    moat_impact: 35,
    passed_phase: true,
  },
  // --- PARTIALS ---
  "Liquidate to VC|Data & Financing Platform|Niche Focus": {
    anti_hint: "You kept the data but aimed too small — Dhirubhai never built a niche, he built a system.",
    brutal_feedback: "Selling the infrastructure is correct. The data platform is correct. But niche focus means you're consciously constraining the addressable market of what could be a statewide intelligence layer. Niche is a defensive posture. Infrastructure Pivot is an offensive one. You left scale on the table.",
    runway_impact: 14,
    control_impact: 8,
    moat_impact: 22,
    passed_phase: false,
  },
  "Expand Sheds|Storage Space|Price War": {
    anti_hint: "You brought a ₹50L budget to a ₹500 Crore infrastructure war — and called it a strategy.",
    brutal_feedback: "Expanding sheds when AgroVault is deploying 50 units at 60% of your operational cost is financial suicide. Competing on storage space means you're in the commodity business permanently. A price war against a VC-backed player with 10x your capital reserve will drain your runway to zero before they blink.",
    runway_impact: -40,
    control_impact: -15,
    moat_impact: -20,
    passed_phase: false,
  },
  "Maintain Assets|Storage Space|Niche Focus": {
    anti_hint: "You chose to stand still while a ₹500 Crore tide came in — stillness is not strategy, it is waiting to drown.",
    brutal_feedback: "Maintaining assets while a better-funded competitor commoditizes your entire category is a slow exit. Niche focus on storage space means you'll control a shrinking slice of a market AgroVault will own in 24 months. You had two years of data that could have become a platform. Instead it's sitting in a spreadsheet.",
    runway_impact: -8,
    control_impact: -8,
    moat_impact: -10,
    passed_phase: false,
  },
  "Liquidate to VC|Transport Hub|Price War": {
    anti_hint: "You sold the sheds and then picked a fight on the road — the same commodity trap, different vehicle.",
    brutal_feedback: "Liquidating to the VC is correct instinct. But pivoting to a transport hub means you're still in the physical logistics commodity business — the same one AgroVault will dominate with their fleet. Price war in transport is a dead end. You had the data. You chose trucks.",
    runway_impact: 10,
    control_impact: 2,
    moat_impact: 5,
    passed_phase: false,
  },
  "Maintain Assets|Data & Financing Platform|Infrastructure Pivot": {
    anti_hint: "You identified the right destination but refused to buy the ticket — half a pivot is still a commodity.",
    brutal_feedback: "The data platform and infrastructure pivot are exactly right. But keeping your physical sheds while AgroVault builds 50 units means you're competing in storage while trying to build software. You can't run both efficiently. Dhirubhai didn't keep the yarn business when he built the refinery.",
    runway_impact: -5,
    control_impact: 5,
    moat_impact: 18,
    passed_phase: false,
  },
};

const ALL_PHASE_RESPONSES: Record<number, PhaseResponses> = {
  1: PHASE_1_RESPONSES,
  2: PHASE_2_RESPONSES,
  3: PHASE_3_RESPONSES,
};

// Generic fallbacks if exact combo not mapped
const GENERIC_FAIL: Record<number, EvalResult> = {
  1: {
    anti_hint: "You optimized for the outcome you could see, not the one Dhirubhai was building toward.",
    brutal_feedback: "Your combination prioritizes short-term metrics over network control. In Phase 1, the only asset worth buying is farmer trust and aggregation data — everything else is a distraction. You protected margin at the cost of monopoly. That trade never favors you in a commodity market.",
    runway_impact: -5,
    control_impact: 5,
    moat_impact: 3,
    passed_phase: false,
  },
  2: {
    anti_hint: "You're still asking permission from the people who blocked you.",
    brutal_feedback: "Phase 2 requires total bypass of the Mandi system — negotiating with it, waiting it out, or routing through it are all forms of dependency. Distribution is won by making the adversary irrelevant, not by working around them carefully. Your produce sat in storage and you lost two cloud kitchen contracts.",
    runway_impact: -14,
    control_impact: -5,
    moat_impact: -4,
    passed_phase: false,
  },
  3: {
    anti_hint: "You're competing on the dimension where a ₹500 Crore company has infinite advantage.",
    brutal_feedback: "Phase 3 has one correct read: the physical infrastructure is a liability the moment AgroVault enters. Any strategy that keeps you competing on storage, transport, or logistics puts you in a war you cannot win. The data and relationships you built over two years are your only non-replicable assets.",
    runway_impact: -12,
    control_impact: -6,
    moat_impact: -8,
    passed_phase: false,
  },
};

export function localEvaluate(phase: number, lever1: string, lever2: string, lever3: string): EvalResult {
  const key = `${lever1}|${lever2}|${lever3}`;
  const phaseMap = ALL_PHASE_RESPONSES[phase] || {};
  return phaseMap[key] || GENERIC_FAIL[phase] || GENERIC_FAIL[1];
}
