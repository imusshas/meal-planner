import { ReactNode } from "react";

type ClientLayoutProps = {
  children: ReactNode;
};

export default function ClientLayout({
  children,
}: ClientLayoutProps) {
  return <div className="mx-auto max-w-7xl p-6">{children}</div>;
}
