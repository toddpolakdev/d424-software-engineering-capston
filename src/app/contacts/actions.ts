"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";
import { requireUser, requireAdmin } from "@/lib/auth-guards";
import { validateContact } from "@/lib/validation/contactValidation";

export type ContactFormValues = {
  firstName: string;
  lastName: string;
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

  const validationResult = validateContact({
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    phone: values.phone,
    company: values.company,
    category: values.category,
  });

  if (!validationResult.isValid) {
    throw new Error("Please fix the contact form errors and try again.");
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
      firstName: validationResult.values.firstName,
      lastName: validationResult.values.lastName,
      email: validationResult.values.email,
      phone: validationResult.values.phone,
      company: validationResult.values.company,
      category: validationResult.values.category,
      notes: values.notes?.trim() || "",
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

  const validationResult = validateContact({
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    phone: values.phone,
    company: values.company,
    category: values.category,
  });

  if (!validationResult.isValid) {
    throw new Error("Please fix the contact form errors and try again.");
  }

  const contact = await prisma.contact.update({
    where: {
      id,
    },
    data: {
      firstName: validationResult.values.firstName,
      lastName: validationResult.values.lastName,
      email: validationResult.values.email,
      phone: validationResult.values.phone,
      company: validationResult.values.company,
      category: validationResult.values.category,
      notes: values.notes?.trim() || "",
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
