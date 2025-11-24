"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import * as Collapsible from "@radix-ui/react-collapsible";
import { ChevronDown, ChevronLeft, MenuIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/app/(auth)/_components/sign-out-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { User } from "@/src/lib/auth";
import { UserAvatar } from "@/components/user-avatar";
import { RouteGroupType } from "@/app/(dashboard)/_types";



type RouteGroupProps = RouteGroupType;

function RouteGroup({ group, items }: RouteGroupProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger asChild>
        <Button
          className="text-foreground/80 flex w-full items-center justify-between font-normal"
          variant={"ghost"}
        >
          {group}
          <div className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <ChevronDown />
          </div>
        </Button>
      </Collapsible.Trigger>

      <Collapsible.Content forceMount>
        <motion.div
          className={`flex flex-col gap-2 ${open ? "" : "pointer-events-none"}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {items.map((item) => (
            <Button
              key={item.href}
              className="w-full justify-start font-normal"
              variant={"link"}
              asChild
            >
              <Link
                className={`flex w-full items-center rounded-md px-5 py-1 transition-all ${pathname === item.href ? "bg-foreground/10 hover:bg-foreground/5" : "hover:bg-foreground/10"}`}
                href={item.href}
              >
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </Link>
            </Button>
          ))}
        </motion.div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

type MoreMenuProps = {
  user: User;
};

function MoreMenu({ user }: MoreMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"ghost"} className="flex h-9 items-center gap-2 px-2">
          <UserAvatar name={user.name} image={user.image} className="size-8" />
          <span className="hidden md:inline">{user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="flex items-center gap-3 px-2 py-1.5">
          <UserAvatar name={user.name} image={user.image} className="size-10" />
          <div>
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" asChild>
          <SignOutButton />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type DashboardCollapsibleProps = {
  user: User;
  title: string;
  routeGroups: RouteGroupType[];
  children: ReactNode;
};

export function DashboardCollapsible({
  user,
  title,
  routeGroups,
  children,
}: DashboardCollapsibleProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-background fixed top-0 right-0 left-0 z-10 flex h-13 w-screen items-center justify-between border px-2">
        <Collapsible.Root className="h-full" open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger className="m-2" asChild>
            <Button size={"icon"} variant={"outline"}>
              <MenuIcon />
            </Button>
          </Collapsible.Trigger>
        </Collapsible.Root>

        <div className="flex">
          <ThemeToggle />
          <MoreMenu user={user} />
        </div>
      </div>
      <Collapsible.Root
        open={open}
        onOpenChange={setOpen}
        className="bg-background fixed top-0 left-0 z-50 h-dvh"
      >
        <Collapsible.Content forceMount>
          <aside
            className={`bg-background fixed top-0 left-0 h-screen w-64 border-4 transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex items-center justify-between px-2 py-1">
              <h1 className="font-semibold">{title}</h1>
              <Collapsible.Trigger asChild>
                <Button size={"icon"} variant={"outline"}>
                  <ChevronLeft />
                </Button>
              </Collapsible.Trigger>
            </div>
            <Separator className="my-2" />
            <div className="mt-4">
              {routeGroups.map((routeGroup) => (
                <RouteGroup {...routeGroup} key={routeGroup.group}></RouteGroup>
              ))}
            </div>
          </aside>
        </Collapsible.Content>
      </Collapsible.Root>
      <main
        className={`transition-margin mt-13 flex-1 p-4 duration-300 ${open ? "ml-64" : "ml-0"}`}
      >
        {children}
      </main>
    </>
  );
}
