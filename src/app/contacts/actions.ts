"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";

const defaultContactOwnerEmail = "user@capstonecrm.com";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  notes?: string;
};

export async function createContact(values: ContactFormValues) {
  const contact = await prisma.contact.create({
    data: {
      firstName: values.name,
      lastName: "",
      email: values.email,
      phone: values.phone,
      company: values.company,
      category: values.category,
      notes: values.notes || "",
      owner: {
        connect: {
          email: defaultContactOwnerEmail,
        },
      },
    },
  });

  revalidatePath("/contacts");

  return mapContactToViewModel(contact, 0);
}

export async function updateContact(id: string, values: ContactFormValues) {
  const contact = await prisma.contact.update({
    where: {
      id,
    },
    data: {
      firstName: values.name,
      lastName: "",
      email: values.email,
      phone: values.phone,
      company: values.company,
      category: values.category,
      notes: values.notes || "",
    },
  });

  revalidatePath("/contacts");

  return mapContactToViewModel(contact, 0);
}

export async function deleteContact(id: string) {
  await prisma.contact.delete({
    where: {
      id,
    },
  });

  revalidatePath("/contacts");
}
