import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Indoor Plants", description: "Plants that thrive inside the home." },
  { name: "Outdoor Plants", description: "Plants suited to outdoor spaces." },
  { name: "Succulents", description: "Water-storing plants that need less frequent watering." },
  { name: "Herbs", description: "Useful culinary and aromatic herbs." },
  { name: "Flowering Plants", description: "Plants grown for their beautiful flowers." },
];

const plants = [
  ["Mona", "Monstera deliciosa", "2025-01-12", 5, "Indirect Sunlight", "Wipe leaves gently.", "Indoor Plants"],
  ["Pothos", "Epipremnum aureum", "2025-02-03", 6, "Indirect Sunlight", "Can trail from a shelf.", "Indoor Plants"],
  ["Snake Plant", "Dracaena trifasciata", "2025-02-18", 14, "Low Light", "Allow soil to dry between watering.", "Indoor Plants"],
  ["Peace Lily", "Spathiphyllum wallisii", "2025-03-01", 5, "Indirect Sunlight", "Enjoys consistently moist soil.", "Indoor Plants"],
  ["Rubber Plant", "Ficus elastica", "2025-03-14", 7, "Indirect Sunlight", "Rotate for even growth.", "Indoor Plants"],
  ["Calathea", "Goeppertia orbifolia", "2025-03-22", 4, "Low Light", "Prefers higher humidity.", "Indoor Plants"],
  ["Aloe", "Aloe vera", "2025-01-20", 14, "Direct Sunlight", "Use a pot with drainage.", "Succulents"],
  ["Jade", "Crassula ovata", "2025-02-11", 12, "Direct Sunlight", "Avoid overwatering.", "Succulents"],
  ["Echeveria", "Echeveria elegans", "2025-04-02", 12, "Direct Sunlight", "Keep water out of the rosette.", "Succulents"],
  ["Zebra Haworthia", "Haworthiopsis attenuata", "2025-04-10", 10, "Indirect Sunlight", "Compact desk plant.", "Succulents"],
  ["Rosemary", "Salvia rosmarinus", "2025-01-15", 5, "Direct Sunlight", "Needs good drainage.", "Herbs"],
  ["Basil", "Ocimum basilicum", "2025-02-08", 2, "Direct Sunlight", "Pinch tips to encourage growth.", "Herbs"],
  ["Mint", "Mentha spicata", "2025-02-25", 3, "Indirect Sunlight", "Grows quickly; keep in its own pot.", "Herbs"],
  ["Parsley", "Petroselinum crispum", "2025-03-05", 3, "Indirect Sunlight", "Harvest outer stems first.", "Herbs"],
  ["Lavender", "Lavandula angustifolia", "2025-03-18", 7, "Direct Sunlight", "Prefers a sunny, airy location.", "Flowering Plants"],
  ["Peaceful Begonia", "Begonia semperflorens", "2025-04-01", 4, "Indirect Sunlight", "Avoid wetting the leaves.", "Flowering Plants"],
  ["Orchid", "Phalaenopsis amabilis", "2025-04-12", 7, "Indirect Sunlight", "Water when roots turn silvery.", "Flowering Plants"],
  ["Marigold", "Tagetes erecta", "2025-04-20", 2, "Direct Sunlight", "Deadhead faded flowers.", "Outdoor Plants"],
  ["Hibiscus", "Hibiscus rosa-sinensis", "2025-01-28", 2, "Direct Sunlight", "Needs bright light to bloom.", "Outdoor Plants"],
  ["Spider Plant", "Chlorophytum comosum", "2025-02-14", 5, "Indirect Sunlight", "Produces small plantlets.", "Indoor Plants"],
  ["Bird of Paradise", "Strelitzia reginae", "2025-03-09", 6, "Direct Sunlight", "Give leaves room to spread.", "Outdoor Plants"],
  ["ZZ Plant", "Zamioculcas zamiifolia", "2025-03-27", 14, "Low Light", "Tolerates missed watering.", "Indoor Plants"],
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({ where: { name: category.name }, update: { description: category.description }, create: category });
  }
  const categoryRows = await prisma.category.findMany();
  const categoryIds = Object.fromEntries(categoryRows.map((category) => [category.name, category.id]));

  for (const [index, item] of plants.entries()) {
    const [name, species, dateAcquired, waterEvery, light, notes, categoryName] = item;
    const existing = await prisma.plant.findFirst({ where: { name, species } });
    const data = {
      name, species,
      dateAcquired: new Date(`${dateAcquired}T00:00:00.000Z`),
      waterEvery, light, notes,
      lastWatered: new Date(Date.now() - ((index % 8) + 1) * 86400000),
      categoryId: categoryIds[categoryName],
    };
    if (existing) await prisma.plant.update({ where: { id: existing.id }, data });
    else await prisma.plant.create({ data });
  }
  console.log(`Seeder completed: ${categoryRows.length} categories and ${plants.length} sample plants processed.`);
}

main()
  .catch((error) => { console.error("Seeder failed:", error); process.exitCode = 1; })
  .finally(async () => { await prisma.$disconnect(); });
