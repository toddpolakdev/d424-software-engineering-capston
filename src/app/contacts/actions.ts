"use server";

import { revalidatePath } from "next/cache";
import { getPrismaClient } from "@/lib/prisma";
import { mapContactToViewModel } from "@/lib/contact-mappers";
import { requireUser, requireAdmin } from "@/lib/auth-guards";
import { validateContact } from "@/lib/validation/contactValidation";
import { ContactUpdatedHistoryEvent } from "@/lib/history/ContactUpdatedHistoryEvent";
import { ContactCreatedHistoryEvent } from "@/lib/history/ContactCreatedHistoryEvent";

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
  const prisma = getPrismaClient();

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

  const historyEvent = new ContactCreatedHistoryEvent({
    firstName: validationResult.values.firstName,
    lastName: validationResult.values.lastName,
    email: validationResult.values.email,
  });

  const changes = historyEvent.getChanges();

  const contact = await prisma.$transaction(async (tx) => {
    const createdContact = await tx.contact.create({
      data: {
        firstName: validationResult.values.firstName,
        lastName: validationResult.values.lastName,
        email: validationResult.values.email,
        phone: validationResult.values.phone,
        company: validationResult.values.company,
        category: validationResult.values.category,
        notes: values.notes?.trim() || "",
        ownerId: dbUser.id,
      },
    });

    await tx.contactHistory.createMany({
      data: changes.map((change) => ({
        contactId: createdContact.id,
        changedByUserId: dbUser.id,
        action: "CREATED",
        fieldName: change.fieldName,
        oldValue: change.oldValue,
        newValue: change.newValue,
      })),
    });

    return tx.contact.findUniqueOrThrow({
      where: {
        id: createdContact.id,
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
  });

  revalidatePath("/contacts");

  return mapContactToViewModel(contact, 0);
}

export async function updateContact(id: string, values: ContactFormValues) {
  const user = await requireUser();
  const prisma = getPrismaClient();

  if (!user.email) {
    throw new Error("A user email is required to update a contact.");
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

  const oldContact = await prisma.contact.findUnique({
    where: {
      id,
    },
    select: {
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      company: true,
      category: true,
      notes: true,
    },
  });

  if (!oldContact) {
    throw new Error("Contact not found.");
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

  const updatedValues = {
    firstName: validationResult.values.firstName,
    lastName: validationResult.values.lastName,
    email: validationResult.values.email,
    phone: validationResult.values.phone,
    company: validationResult.values.company,
    category: validationResult.values.category,
    notes: values.notes?.trim() || "",
  };

  const historyEvent = new ContactUpdatedHistoryEvent(
    oldContact,
    updatedValues,
  );

  const changes = historyEvent.getChanges();

  const contact = await prisma.$transaction(async (tx) => {
    await tx.contact.update({
      where: {
        id,
      },
      data: updatedValues,
    });

    if (changes.length > 0) {
      await tx.contactHistory.createMany({
        data: changes.map((change) => ({
          contactId: id,
          changedByUserId: dbUser.id,
          action: "UPDATED",
          fieldName: change.fieldName,
          oldValue: change.oldValue,
          newValue: change.newValue,
        })),
      });
    }

    const updatedContactWithHistory = await tx.contact.findUniqueOrThrow({
      where: {
        id,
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

    return updatedContactWithHistory;
  });

  revalidatePath("/contacts");

  return mapContactToViewModel(contact, 0);
}

export async function deleteContact(id: string) {
  await requireAdmin();
  const prisma = getPrismaClient();

  await prisma.contact.delete({
    where: {
      id,
    },
  });

  revalidatePath("/contacts");
}
