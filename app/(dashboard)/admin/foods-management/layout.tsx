import { TabsLayout } from "@/app/(dashboard)/admin/_components/tabs";
import { ReactNode } from "react";

type FoodsManagementLayoutProps = {
  children: ReactNode;
};

export default function FoodsManagementLayout({ children }: FoodsManagementLayoutProps) {
  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-6">
        <TabsLayout />
      </div>
      {children}
    </div>
  );
}
