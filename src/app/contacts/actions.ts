"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";
import { requireUser, requireAdmin } from "@/lib/auth-guards";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  notes?: string;
};

export async function createContact(values: ContactFormValues) {
  const user = await requireUser();

  if (!user.email) {
    throw new Error("A user email is required to create a contact.");
  }

  const dbUser = await prisma.user.upsert({
    where: {
      email: user.email,
    },
    update: {
      name: user.name ?? user.email,
    },
    create: {
      name: user.name ?? user.email,
      email: user.email,
      role: "USER",
    },
  });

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
          id: dbUser.id,
        },
      },
    },
  });

  revalidatePath("/contacts");

  return mapContactToViewModel(contact, 0);
}

export async function updateContact(id: string, values: ContactFormValues) {
  await requireUser();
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
  await requireAdmin();
  await prisma.contact.delete({
    where: {
      id,
    },
  });

  revalidatePath("/contacts");
}
