import { CategoryCards } from "@/app/(dashboard)/admin/foods-management/categories/_components/category-cards";
import { CategoryFormDialog } from "@/app/(dashboard)/admin/foods-management/categories/_components/category-form-dialog";

export default function AdminFoodCategories() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold md:text-3xl">Categories List</h1>
        <CategoryFormDialog />
      </div>

      <CategoryCards />
    </>
  );
}
