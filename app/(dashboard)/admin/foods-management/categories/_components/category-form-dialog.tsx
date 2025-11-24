"use client";

import { useCategoriesStore } from "@/app/(dashboard)/admin/foods-management/categories/_stores/use-category-store";
import {
  categoryDefaultValues,
  categorySchema,
} from "@/app/(dashboard)/admin/foods-management/categories/_types/category-schema";
import {
  useCreateCategory,
  useUpdateCategory,
} from "@/app/(dashboard)/admin/foods-management/categories/_use-category/use-category-mutations";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/src/lib/tanstack-form";
import { Plus } from "lucide-react";
import { useId } from "react";

type CategoryFormDialogProps = {
  smallTrigger?: boolean;
};

function CategoryFormDialog({ smallTrigger }: CategoryFormDialogProps) {
  const id = useId();
  const {
    selectedCategory,
    updateSelectedCategory,
    categoryDialogOpen,
    updateCategoryDialogOpen,
  } = useCategoriesStore();

  function handleDialogOpenChange(open: boolean) {
    updateCategoryDialogOpen(open);

    if (!open) {
      updateSelectedCategory(null);
      form.reset(categoryDefaultValues);
    }
  }

  function handleSuccess() {
    handleDialogOpenChange(false);
  }
  const { mutate: createCategory } = useCreateCategory({
    onSuccess: handleSuccess,
  });
  const { mutate: updateCategory } = useUpdateCategory({
    onSuccess: handleSuccess,
  });

  const formId = `create-or-update-category-form-${id}`;
  const form = useAppForm({
    canSubmitWhenInvalid: false,
    defaultValues: selectedCategory
      ? ({
          action: "update",
          id: selectedCategory.id,
          name: selectedCategory.name,
        } as const)
      : categoryDefaultValues,
    validators: {
      onChange: categorySchema,
      onSubmit: categorySchema,
    },
    onSubmit: async ({ value }) => {
      if (value.action === "create") {
        createCategory(value);
      } else {
        updateCategory(value);
      }
    },
  });

  return (
    <Dialog open={categoryDialogOpen} onOpenChange={handleDialogOpenChange}>
      <DialogTrigger asChild>
        <Button
          size={smallTrigger ? "icon" : "default"}
          variant={smallTrigger ? "ghost" : "default"}
          type="button"
        >
          {smallTrigger ? (
            <Plus />
          ) : (
            <>
              <Plus className="mr-2" /> New Category
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl">
            {selectedCategory?.id ? "Edit" : "Create"} Category
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="sr-only">
          Category form dialog
        </DialogDescription>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.AppField name="name">
              {(field) => (
                <field.FormInput
                  type="text"
                  label="Category Name"
                  placeholder="Fruits"
                />
              )}
            </form.AppField>
          </FieldGroup>
        </form>
        <form.AppForm>
          <DialogFooter>
            <form.FormButton
              label={selectedCategory?.id ? "Edit" : "Create"}
              formId={formId}
            />
          </DialogFooter>
        </form.AppForm>
      </DialogContent>
    </Dialog>
  );
}

export { CategoryFormDialog };
