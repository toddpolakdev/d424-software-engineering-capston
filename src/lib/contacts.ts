import { prisma } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";

export async function getContacts() {
  const contacts = await prisma.contact.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      history: {
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        include: {
          changedBy: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  return contacts.map(mapContactToViewModel);
}
