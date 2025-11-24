"use server";

import { prisma } from "@/src/lib/prisma";

const getCategories = async () => {
  return prisma.category.findMany({
    orderBy: { createdAt: "desc" },
  });
};

const getCategory = async (id: string) => {
  return prisma.category.findUnique({ where: { id } });
};

export { getCategories, getCategory };
