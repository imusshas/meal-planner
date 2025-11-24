"use client";
import { ServingUnitCardsSkeleton } from "@/app/(dashboard)/admin/foods-management/serving-units/_components/serving-unit-cards-skeleton";
import { useServingUnitsStore } from "@/app/(dashboard)/admin/foods-management/serving-units/_stores/use-serving-unit-store";
import { useDeleteServingUnit } from "@/app/(dashboard)/admin/foods-management/serving-units/_use-serving-unit/use-serving-unit-mutations";
import { useServingUnits } from "@/app/(dashboard)/admin/foods-management/serving-units/_use-serving-unit/use-serving-unit-queries";
import { LoadingIconButton } from "@/components/loading-buttons";

import { NoItemsFound } from "@/components/no-items-found";
import { Button } from "@/components/ui/button";
import { ServingUnitData } from "@/src/lib/types";
import { alert } from "@/stores/use-global-store";

import { Edit, Trash } from "lucide-react";

const ServingUnitCards = () => {
  const { updateSelectedServingUnit, updateServingUnitDialogOpen } =
    useServingUnitsStore();

  const { data: servingUnits, isPending } = useServingUnits();

  if (isPending) {
    return <ServingUnitCardsSkeleton />;
  }

  if (servingUnits?.length === 0) {
    return (
      <NoItemsFound
        onClick={() => {
          updateSelectedServingUnit(null);
          updateServingUnitDialogOpen(true);
        }}
      />
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {servingUnits?.map((servingUnit) => (
        <div
          key={servingUnit.id}
          className="bg-accent flex flex-col justify-between gap-3 rounded-lg p-6 shadow-md"
        >
          <p className="truncate">{servingUnit.name}</p>
          <div className="flex gap-1">
            <EditServingUnit servingUnit={servingUnit} />
            <DeleteServingUnit servingUnit={servingUnit} />
          </div>
        </div>
      ))}
    </div>
  );
};

type CategoryProps = {
  servingUnit: ServingUnitData;
};

function EditServingUnit({ servingUnit }: CategoryProps) {
  const { updateSelectedServingUnit, updateServingUnitDialogOpen } =
    useServingUnitsStore();
  return (
    <Button
      className="size-6"
      variant={"ghost"}
      size={"icon"}
      onClick={() => {
        updateSelectedServingUnit(servingUnit);
        updateServingUnitDialogOpen(true);
      }}
    >
      <Edit />
    </Button>
  );
}

function DeleteServingUnit({ servingUnit }: CategoryProps) {
  const { mutate, isPending } = useDeleteServingUnit();

  return (
    <LoadingIconButton
      className="text-destructive hover:text-destructive size-6"
      loading={isPending}
      onClick={() => {
        alert({
          onConfirm: () => mutate(servingUnit.id),
        });
      }}
    >
      <Trash />
    </LoadingIconButton>
  );
}

export { ServingUnitCards };
