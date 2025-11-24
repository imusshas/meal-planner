"use client";

import { CategoryCardsSkeleton } from "@/app/(dashboard)/admin/foods-management/categories/_components/category-cards-skeleton";
import { useCategoriesStore } from "@/app/(dashboard)/admin/foods-management/categories/_stores/use-category-store";
import { useDeleteCategory } from "@/app/(dashboard)/admin/foods-management/categories/_use-category/use-category-mutations";
import { useCategories } from "@/app/(dashboard)/admin/foods-management/categories/_use-category/use-category-queries";
import { LoadingIconButton } from "@/components/loading-buttons";
import { NoItemsFound } from "@/components/no-items-found";
import { Button } from "@/components/ui/button";
import { CategoryData } from "@/src/lib/types";
import { alert } from "@/stores/use-global-store";
import { Edit, Trash } from "lucide-react";

function CategoryCards() {
  const { data: categories, isPending } = useCategories();
  const { updateCategoryDialogOpen, updateSelectedCategory } =
    useCategoriesStore();

  if (isPending) {
    return <CategoryCardsSkeleton />;
  }

  if (categories?.length === 0) {
    return (
      <NoItemsFound
        onClick={() => {
          updateCategoryDialogOpen(true);
          updateSelectedCategory(null);
        }}
      />
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {categories?.map((category) => (
        <div
          key={category.id}
          className="bg-accent flex flex-col justify-between gap-3 rounded-lg p-6 shadow-md"
        >
          <p className="truncate">{category.name}</p>
          <div className="flex gap-1">
            <EditCategory category={category} />
            <DeleteCategory category={category} />
          </div>
        </div>
      ))}
    </div>
  );
}

type CategoryProps = {
  category: CategoryData;
};

function EditCategory({ category }: CategoryProps) {
  const { updateCategoryDialogOpen, updateSelectedCategory } =
    useCategoriesStore();
  return (
    <Button
      className="size-6"
      variant={"ghost"}
      size={"icon"}
      onClick={() => {
        updateSelectedCategory(category);
        updateCategoryDialogOpen(true);
      }}
    >
      <Edit />
    </Button>
  );
}

function DeleteCategory({ category }: CategoryProps) {
  const { mutate, isPending } = useDeleteCategory();

  return (
    <LoadingIconButton
      className="text-destructive hover:text-destructive size-6"
      loading={isPending}
      onClick={() => {
        alert({
          onConfirm: () => mutate(category.id),
        });
      }}
    >
      <Trash />
    </LoadingIconButton>
  );
}

export { CategoryCards };
