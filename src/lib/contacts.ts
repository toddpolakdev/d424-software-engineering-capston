import { withPrismaRetry } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";

export async function getContacts() {
  const contacts = await withPrismaRetry((client) =>
    client.contact.findMany({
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
    }),
  );

  return contacts.map(mapContactToViewModel);
}
