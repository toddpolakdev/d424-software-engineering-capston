// prisma/seed.ts

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL or DIRECT_URL must be defined");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const seededContacts = [
  {
    firstName: "Avery",
    lastName: "Johnson",
    email: "avery.johnson@example.com",
    phone: "937-555-0101",
    company: "Blue Ridge Supply",
    category: "Customer",
    notes: "Interested in quarterly follow-up.",
  },
  {
    firstName: "Morgan",
    lastName: "Smith",
    email: "morgan.smith@example.com",
    phone: "937-555-0102",
    company: "Summit Retail Group",
    category: "Lead",
    notes: "Requested pricing information.",
  },
  {
    firstName: "Jordan",
    lastName: "Lee",
    email: "jordan.lee@example.com",
    phone: "937-555-0103",
    company: "Northstar Logistics",
    category: "Vendor",
    notes: "Primary vendor contact.",
  },
  {
    firstName: "Taylor",
    lastName: "Brown",
    email: "taylor.brown@example.com",
    phone: "937-555-0104",
    company: "Evergreen Financial",
    category: "Customer",
    notes: "Long-term account.",
  },
  {
    firstName: "Casey",
    lastName: "Davis",
    email: "casey.davis@example.com",
    phone: "937-555-0105",
    company: "BrightPath Marketing",
    category: "Partner",
    notes: "Marketing partnership contact.",
  },
  {
    firstName: "Riley",
    lastName: "Wilson",
    email: "riley.wilson@example.com",
    phone: "937-555-0106",
    company: "Blue Ridge Supply",
    category: "Lead",
    notes: "Needs demo scheduled.",
  },
  {
    firstName: "Jamie",
    lastName: "Miller",
    email: "jamie.miller@example.com",
    phone: "937-555-0107",
    company: "Summit Retail Group",
    category: "Customer",
    notes: "Recently converted from lead.",
  },
  {
    firstName: "Quinn",
    lastName: "Moore",
    email: "quinn.moore@example.com",
    phone: "937-555-0108",
    company: "Lakeside Consulting",
    category: "Lead",
    notes: "Follow up next month.",
  },
  {
    firstName: "Skyler",
    lastName: "Taylor",
    email: "skyler.taylor@example.com",
    phone: "937-555-0109",
    company: "Northstar Logistics",
    category: "Vendor",
    notes: "Handles shipping questions.",
  },
  {
    firstName: "Drew",
    lastName: "Anderson",
    email: "drew.anderson@example.com",
    phone: "937-555-0110",
    company: "Pioneer Health",
    category: "Customer",
    notes: "Requested account review.",
  },
  {
    firstName: "Reese",
    lastName: "Thomas",
    email: "reese.thomas@example.com",
    phone: "937-555-0111",
    company: "Cedar Creek Designs",
    category: "Partner",
    notes: "Design collaboration contact.",
  },
  {
    firstName: "Hayden",
    lastName: "Jackson",
    email: "hayden.jackson@example.com",
    phone: "937-555-0112",
    company: "Evergreen Financial",
    category: "Lead",
    notes: "Sent intro email.",
  },
  {
    firstName: "Parker",
    lastName: "White",
    email: "parker.white@example.com",
    phone: "937-555-0113",
    company: "BrightPath Marketing",
    category: "Customer",
    notes: "Active customer account.",
  },
  {
    firstName: "Rowan",
    lastName: "Harris",
    email: "rowan.harris@example.com",
    phone: "937-555-0114",
    company: "Lakeside Consulting",
    category: "Vendor",
    notes: "Consulting services contact.",
  },
  {
    firstName: "Emerson",
    lastName: "Martin",
    email: "emerson.martin@example.com",
    phone: "937-555-0115",
    company: "Pioneer Health",
    category: "Customer",
    notes: "Needs renewal reminder.",
  },
  {
    firstName: "Finley",
    lastName: "Thompson",
    email: "finley.thompson@example.com",
    phone: "937-555-0116",
    company: "Cedar Creek Designs",
    category: "Lead",
    notes: "Asked about onboarding.",
  },
  {
    firstName: "Dakota",
    lastName: "Garcia",
    email: "dakota.garcia@example.com",
    phone: "937-555-0117",
    company: "Metro Tech Solutions",
    category: "Customer",
    notes: "Technical decision maker.",
  },
  {
    firstName: "Sage",
    lastName: "Martinez",
    email: "sage.martinez@example.com",
    phone: "937-555-0118",
    company: "Metro Tech Solutions",
    category: "Partner",
    notes: "Integration partner.",
  },
  {
    firstName: "Logan",
    lastName: "Robinson",
    email: "logan.robinson@example.com",
    phone: "937-555-0119",
    company: "Oak Valley Foods",
    category: "Vendor",
    notes: "Food service supplier.",
  },
  {
    firstName: "Blake",
    lastName: "Clark",
    email: "blake.clark@example.com",
    phone: "937-555-0120",
    company: "Oak Valley Foods",
    category: "Lead",
    notes: "Trade show contact.",
  },
  {
    firstName: "Cameron",
    lastName: "Rodriguez",
    email: "cameron.rodriguez@example.com",
    phone: "937-555-0121",
    company: "Riverbend Manufacturing",
    category: "Customer",
    notes: "Manufacturing account.",
  },
  {
    firstName: "Alex",
    lastName: "Lewis",
    email: "alex.lewis@example.com",
    phone: "937-555-0122",
    company: "Riverbend Manufacturing",
    category: "Vendor",
    notes: "Procurement contact.",
  },
  {
    firstName: "Kendall",
    lastName: "Walker",
    email: "kendall.walker@example.com",
    phone: "937-555-0123",
    company: "Silverline Media",
    category: "Lead",
    notes: "Requested product overview.",
  },
  {
    firstName: "Marley",
    lastName: "Hall",
    email: "marley.hall@example.com",
    phone: "937-555-0124",
    company: "Silverline Media",
    category: "Partner",
    notes: "Media partnership contact.",
  },
  {
    firstName: "Charlie",
    lastName: "Allen",
    email: "charlie.allen@example.com",
    phone: "937-555-0125",
    company: "Greenfield Services",
    category: "Customer",
    notes: "Recently added seeded contact.",
  },
];

async function main() {
  console.log("Starting seed...");

  const adminPasswordHash = await bcrypt.hash("Admin123!", 10);
  const userPasswordHash = await bcrypt.hash("User123!", 10);

  const adminUser = await prisma.user.upsert({
    where: {
      email: "admin@capstonecrm.com",
    },
    update: {
      name: "Admin User",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
    create: {
      name: "Admin User",
      email: "admin@capstonecrm.com",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
  });

  const standardUser = await prisma.user.upsert({
    where: {
      email: "user@capstonecrm.com",
    },
    update: {
      name: "Standard User",
      passwordHash: userPasswordHash,
      role: Role.USER,
    },
    create: {
      name: "Standard User",
      email: "user@capstonecrm.com",
      passwordHash: userPasswordHash,
      role: Role.USER,
    },
  });

  await prisma.contact.deleteMany({
    where: {
      email: {
        in: seededContacts.map((contact) => contact.email),
      },
    },
  });

  await Promise.all(
    seededContacts.map((contact) =>
      prisma.contact.create({
        data: {
          ...contact,
          owner: {
            connect: {
              id: standardUser.id,
            },
          },
        },
      }),
    ),
  );

  console.log("Seed completed.");
  console.log({
    adminUser: {
      id: adminUser.id,
      email: adminUser.email,
      role: adminUser.role,
    },
    standardUser: {
      id: standardUser.id,
      email: standardUser.email,
      role: standardUser.role,
    },
    contactsCreated: seededContacts.length,
  });
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
