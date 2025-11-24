import {
  getServingUnit,
  getServingUnits,
} from "@/app/(dashboard)/admin/foods-management/serving-units/_services/serving-unit-queries";
import { useQuery } from "@tanstack/react-query";

const useServingUnits = () => {
  return useQuery({
    queryKey: ["serving-units"],
    queryFn: getServingUnits,
  });
};

const useServingUnit = (id: string) => {
  return useQuery({
    queryKey: ["serving-units", { id }],
    queryFn: () => getServingUnit(id),
  });
};

export { useServingUnit, useServingUnits };
