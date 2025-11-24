"use client";

import { useServingUnitsStore } from "@/app/(dashboard)/admin/foods-management/serving-units/_stores/use-serving-unit-store";
import {
  servingUnitDefaultValues,
  servingUnitSchema,
} from "@/app/(dashboard)/admin/foods-management/serving-units/_types/serving-unit-schema";
import {
  useCreateServingUnit,
  useUpdateServingUnit,
} from "@/app/(dashboard)/admin/foods-management/serving-units/_use-serving-unit/use-serving-unit-mutations";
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

function ServingUnitFormDialog({ smallTrigger }: CategoryFormDialogProps) {
  const id = useId();
  const {
    selectedServingUnit,
    updateSelectedServingUnit,
    servingUnitDialogOpen,
    updateServingUnitDialogOpen,
  } = useServingUnitsStore();

  function handleSuccess() {
    handleDialogOpenChange(false);
  }
  const { mutate: createServingUnit } = useCreateServingUnit({
    onSuccess: handleSuccess,
  });
  const { mutate: updateServingUnit } = useUpdateServingUnit({
    onSuccess: handleSuccess,
  });

  const formId = `create-or-update-serving-unit-form-${id}`;
  const form = useAppForm({
    canSubmitWhenInvalid: false,
    defaultValues: selectedServingUnit
      ? ({
          action: "update",
          id: selectedServingUnit.id,
          name: selectedServingUnit.name,
        } as const)
      : servingUnitDefaultValues,
    validators: {
      onChange: servingUnitSchema,
      onSubmit: servingUnitSchema,
    },
    onSubmit: async ({ value }) => {
      if (value.action === "create") {
        createServingUnit(value);
      } else {
        updateServingUnit(value);
      }
    },
  });

  function handleDialogOpenChange(open: boolean) {
    updateServingUnitDialogOpen(open);

    if (!open) {
      updateSelectedServingUnit(null);
      form.reset(servingUnitDefaultValues);
    }
  }

  return (
    <Dialog open={servingUnitDialogOpen} onOpenChange={handleDialogOpenChange}>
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
              <Plus className="mr-2" /> New Serving Unit
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl">
            {selectedServingUnit?.id ? "Edit" : "Create"} Serving Unit
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="sr-only">
          Serving unit form dialog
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
                  label="Serving Unit Name"
                  placeholder="Spoon"
                />
              )}
            </form.AppField>
          </FieldGroup>
        </form>
        <form.AppForm>
          <DialogFooter>
            <form.FormButton
              label={selectedServingUnit?.id ? "Edit" : "Create"}
              formId={formId}
            />
          </DialogFooter>
        </form.AppForm>
      </DialogContent>
    </Dialog>
  );
}

export { ServingUnitFormDialog };
