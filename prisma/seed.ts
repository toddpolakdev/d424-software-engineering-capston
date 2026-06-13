// prisma/seed.ts

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL or DIRECT_URL must be defined");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const seedUserEmails = ["admin@capstonecrm.com", "user@capstonecrm.com"];

async function main() {
  console.log("Starting seed...");

  await prisma.contact.deleteMany({
    where: {
      owner: {
        email: {
          in: seedUserEmails,
        },
      },
    },
  });

  await prisma.user.deleteMany({
    where: {
      email: {
        in: seedUserEmails,
      },
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@capstonecrm.com",
      role: Role.ADMIN,
      contacts: {
        create: [
          {
            firstName: "Ava",
            lastName: "Thompson",
            email: "ava.thompson@example.com",
            phone: "(937) 555-0101",
            company: "Northwind Traders",
            title: "Operations Manager",
            notes: "Primary contact for onboarding and account setup.",
            category: "Client",
          },
          {
            firstName: "Marcus",
            lastName: "Lee",
            email: "marcus.lee@example.com",
            phone: "(937) 555-0102",
            company: "Blue Ridge Manufacturing",
            title: "Plant Supervisor",
            notes: "Interested in quarterly reporting features.",
            category: "Lead",
          },
          {
            firstName: "Sofia",
            lastName: "Garcia",
            email: "sofia.garcia@example.com",
            phone: "(937) 555-0103",
            company: "Summit Financial",
            title: "Client Services Director",
            notes: "Requested follow-up about admin permissions.",
            category: "Partner",
          },
        ],
      },
    },
  });

  const standardUser = await prisma.user.create({
    data: {
      name: "Standard User",
      email: "user@capstonecrm.com",
      role: Role.USER,
      contacts: {
        create: [
          {
            firstName: "Ethan",
            lastName: "Brooks",
            email: "ethan.brooks@example.com",
            phone: "(614) 555-0201",
            company: "Northwind Traders",
            title: "Sales Coordinator",
            notes: "Needs updated phone number after next meeting.",
            category: "Vendor",
          },
          {
            firstName: "Mia",
            lastName: "Johnson",
            email: "mia.johnson@example.com",
            phone: "(614) 555-0202",
            company: "Evergreen Health",
            title: "Account Manager",
            notes: "Prefers email communication.",
            category: "Client",
          },
          {
            firstName: "Noah",
            lastName: "Patel",
            email: "noah.patel@example.com",
            phone: "(614) 555-0203",
            company: "Summit Financial",
            title: "Business Analyst",
            notes: "Good sample contact for report grouping.",
            category: "Client",
          },
        ],
      },
    },
  });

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
