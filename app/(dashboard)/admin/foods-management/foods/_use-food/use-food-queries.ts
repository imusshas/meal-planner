import {
  getFood,
  getFoods,
} from "@/app/(dashboard)/admin/foods-management/foods/_services/food-queries";
import { FoodFiltersSchema } from "@/app/(dashboard)/admin/foods-management/foods/_types/food-filters-schema";
import { useQuery } from "@tanstack/react-query";

const useFoods = (filters: FoodFiltersSchema) => {
  return useQuery({
    queryKey: ["foods", { ...filters }],
    queryFn: () => getFoods(filters),
  });
};

const useFood = (id: string) => {
  return useQuery({
    queryKey: ["foods", { id }],
    queryFn: () => getFood(id),
  });
};

export { useFood, useFoods };
