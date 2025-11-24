import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/app/(dashboard)/admin/foods-management/categories/_services/category-mutations";
import { CategorySchemaType } from "@/app/(dashboard)/admin/foods-management/categories/_types/category-schema";
import { CategoriesData } from "@/src/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
type CategoryMutationOptions = {
  onSuccess?: () => void;
};

const useCreateCategory = ({ onSuccess }: CategoryMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CategorySchemaType) => createCategory(data),
    onSuccess: async (createdCategory) => {
      await queryClient.cancelQueries({ queryKey: ["categories"] });
      queryClient.setQueryData<CategoriesData>(["categories"], (oldData) => {
        if (!oldData) return [createdCategory];
        return [createdCategory, ...oldData];
      });
      onSuccess?.();
      toast.success("Category created successfully.");
    },
    onError: () => {
      toast.error("Error creating category. Please try again.");
    },
  });
};

const useUpdateCategory = ({ onSuccess }: CategoryMutationOptions = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CategorySchemaType) => updateCategory(data),
    onSuccess: async (updatedCategory) => {
      await queryClient.cancelQueries({ queryKey: ["categories"] });
      queryClient.setQueryData<CategoriesData>(["categories"], (oldData) => {
        if (!oldData) return [updatedCategory];
        return oldData.map((category) =>
          category.id === updatedCategory.id ? updatedCategory : category,
        );
      });
      onSuccess?.();
      toast.success("Category updated successfully.");
    },
    onError: () => {
      toast.error("Error updating category. Please try again.");
    },
  });
};

const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => await deleteCategory(id),
    onSuccess: async (deletedCategory) => {
      await queryClient.cancelQueries({ queryKey: ["categories"] });
      queryClient.setQueryData<CategoriesData>(["categories"], (oldData) => {
        if (!oldData) return;
        return oldData.filter((category) => category.id !== deletedCategory.id);
      });
      toast.success("Category deleted successfully.");
    },
    onError: () => {
      toast.error("Error deleting category. Please try again.");
    },
  });
};

export { useCreateCategory, useUpdateCategory, useDeleteCategory };
