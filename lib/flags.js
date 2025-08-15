export const DEFAULT_FLAGS = {
  MISSIONS_ENABLED: true,
  PASSPORTS_ENABLED: true,
  BNPL_ENABLED: true,
  LOAN_LINK_ENABLED: true,
  WALLET_ENABLED: true,
  FEED_ENABLED: true,
  MERCHANTS_ENABLED: true,
  REFERRALS_ENABLED: true,
  NOTIFICATIONS_ENABLED: true,
};

const STORAGE_KEY = "mulanex_flags_v1";

export function loadFlags() {
  try {
    if (typeof window === "undefined") return { ...DEFAULT_FLAGS };
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_FLAGS, ...JSON.parse(raw) } : { ...DEFAULT_FLAGS };
  } catch {
    return { ...DEFAULT_FLAGS };
  }
}

export function saveFlags(nextFlags) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFlags));
  } catch {}
}

// Demo data
export const missions = [
  { id: "m1", title: "Pay 3 IOUs on time", reward: "+25 XP", status: "in-progress" },
  { id: "m2", title: "Invite 5 friends", reward: "+50 XP", status: "locked" },
  { id: "m3", title: "Complete KYC Passport", reward: "+100 XP", status: "available" },
];

export const passports = [
  { level: "Bronze", requirements: "Verify phone & email", perks: "LoanLink access" },
  { level: "Silver", requirements: "Add income & contacts", perks: "Better rates" },
  { level: "Gold", requirements: "Bank link + history", perks: "Instant disbursals" },
];
