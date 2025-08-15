export const ious = [
  { id: "1", from: "Chipo", to: "Thabo", amount: 500, due: "2025-08-31", status: "pending" },
  { id: "2", from: "Liam", to: "Amina", amount: 1200, due: "2025-09-15", status: "confirmed" },
  { id: "3", from: "Mwayi", to: "John", amount: 250, due: "2025-08-18", status: "pending" },
];

export const bnplDeals = [
  { merchant: "AutoHut", item: "Yango Driver Kit", price: "3 × 1,850 ZMW", apr: "24%" },
  { merchant: "ZedPhones", item: "Tecno Camon 30", price: "4 × 2,200 ZMW", apr: "20%" },
  { merchant: "MamaShop", item: "Mini Freezer", price: "6 × 700 ZMW", apr: "28%" },
];

export const wallet = {
  xp: 240,
  history: [
    { id: "w1", text: "Mission reward", delta: "+25 XP", date: "2025-08-10" },
    { id: "w2", text: "Referral bonus", delta: "+50 XP", date: "2025-08-08" },
    { id: "w3", text: "IOU on-time", delta: "+10 XP", date: "2025-08-05" },
  ]
};

export const feed = [
  { id: "f1", text: "New merchant onboarded: AutoHut", date: "2025-08-02" },
  { id: "f2", text: "Passport ‘Silver’ now unlocks better BNPL rates", date: "2025-08-01" },
];

export const merchants = [
  { id: "me1", name: "AutoHut", category: "Transport Kits" },
  { id: "me2", name: "ZedPhones", category: "Electronics" },
  { id: "me3", name: "MamaShop", category: "Appliances" },
];
