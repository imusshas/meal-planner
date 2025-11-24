import { Button } from "@/components/ui/button";
import { CircleOff } from "lucide-react";

type NoItemsFoundProps = {
  onClick: () => void;
};

function NoItemsFound({ onClick }: NoItemsFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
      <CircleOff className="text-primary" />
      <h3 className="text-lg font-medium">No Items Found</h3>
      <p className="text-muted-foreground text-sm">Try adding new Items</p>
      <Button variant={"outline"} onClick={onClick}>
        Add New Item
      </Button>
    </div>
  );
}

export { NoItemsFound };
