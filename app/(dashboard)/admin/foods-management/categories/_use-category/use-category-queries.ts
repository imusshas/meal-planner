import {
  getCategories,
  getCategory,
} from "@/app/(dashboard)/admin/foods-management/categories/_services/category-queries";
import { useQuery } from "@tanstack/react-query";

const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};

const useCategory = (id: string) => {
  return useQuery({
    queryKey: ["categories", { id }],
    queryFn: () => getCategory(id),
  });
};

export { useCategory, useCategories };
