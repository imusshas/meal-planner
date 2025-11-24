"use server";

import { prisma } from "@/src/lib/prisma";

const getServingUnits = async () => {
  return prisma.servingUnit.findMany({
    orderBy: { createdAt: "desc" },
  });
};

const getServingUnit = async (id: string) => {
  return prisma.servingUnit.findUnique({ where: { id } });
};

export { getServingUnits, getServingUnit };
