import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedDoor = {
  tier: "Hypermarket" | "Supermarket" | "HoReCa";
  account: string;
  area: string;
  rep: string;
  bundleValueAED: number;
};

const doors: SeedDoor[] = [
  // Sehl — Hypermarkets, AED 3654 each
  { tier: "Hypermarket", account: "Lulu Al Barsha", area: "Al Barsha", rep: "Sehl", bundleValueAED: 3654 },
  { tier: "Hypermarket", account: "Carrefour Mall of the Emirates", area: "Al Barsha", rep: "Sehl", bundleValueAED: 3654 },
  { tier: "Hypermarket", account: "Carrefour Deira City Centre", area: "Deira", rep: "Sehl", bundleValueAED: 3654 },
  { tier: "Hypermarket", account: "Carrefour Mirdif City Centre", area: "Mirdif", rep: "Sehl", bundleValueAED: 3654 },
  { tier: "Hypermarket", account: "Carrefour Ibn Battuta", area: "Jebel Ali", rep: "Sehl", bundleValueAED: 3654 },
  { tier: "Hypermarket", account: "Carrefour Al Shindagha", area: "Al Shindagha", rep: "Sehl", bundleValueAED: 3654 },

  // Siddiq Sirj — Supermarkets, AED 1827 each
  { tier: "Supermarket", account: "Nesto Al Qusais", area: "Al Qusais", rep: "Siddiq Sirj", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Nesto Karama", area: "Karama", rep: "Siddiq Sirj", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Nesto Muhaisnah", area: "Muhaisnah", rep: "Siddiq Sirj", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Nesto Al Nahda", area: "Al Nahda (Sharjah)", rep: "Siddiq Sirj", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Nesto Butina", area: "Butina (Sharjah)", rep: "Siddiq Sirj", bundleValueAED: 1827 },

  // Vishnuram K M — Supermarkets, AED 1827 each
  { tier: "Supermarket", account: "Al Madina Naif", area: "Naif", rep: "Vishnuram K M", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Al Madina Al Ras", area: "Al Ras", rep: "Vishnuram K M", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Al Madina Satwa", area: "Satwa", rep: "Vishnuram K M", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Al Madina International City", area: "International City", rep: "Vishnuram K M", bundleValueAED: 1827 },
  { tier: "Supermarket", account: "Al Madina Al Quoz", area: "Al Quoz", rep: "Vishnuram K M", bundleValueAED: 1827 },

  // Mohamed Aslam — HoReCa, AED 787 each
  { tier: "HoReCa", account: "Al Qasr Grand Hotel", area: "Dubai", rep: "Mohamed Aslam", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Palm Vista Hotel & Suites", area: "Dubai", rep: "Mohamed Aslam", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Oasis Rotunda Hotel", area: "Dubai", rep: "Mohamed Aslam", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Golden Sands Business Hotel", area: "Dubai", rep: "Mohamed Aslam", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Marina Bay Residence Banquet Kitchen", area: "Dubai Marina", rep: "Mohamed Aslam", bundleValueAED: 787 },

  // Shabab — HoReCa, AED 787 each
  { tier: "HoReCa", account: "Zaitoon Levant Restaurant", area: "Dubai", rep: "Shabab", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Bait Al Mandi", area: "Dubai", rep: "Shabab", bundleValueAED: 787 },
  { tier: "HoReCa", account: "La Casa Catering Co.", area: "Dubai", rep: "Shabab", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Sweet Crumb Bakery & Desserts", area: "Dubai", rep: "Shabab", bundleValueAED: 787 },
  { tier: "HoReCa", account: "Karak & Co. Cafe Group", area: "Dubai", rep: "Shabab", bundleValueAED: 787 },
];

async function main() {
  const count = await prisma.door.count();
  if (count > 0) {
    console.log(`Seed skipped: ${count} doors already exist.`);
    return;
  }
  await prisma.door.createMany({ data: doors });
  await prisma.activity.create({
    data: { action: "Seed", detail: `Seeded ${doors.length} pilot doors` },
  });
  console.log(`Seeded ${doors.length} doors.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
