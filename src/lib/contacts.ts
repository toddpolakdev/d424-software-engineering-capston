import { prisma } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";

export async function getContacts() {
  const contacts = await prisma.contact.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return contacts.map(mapContactToViewModel);
}
