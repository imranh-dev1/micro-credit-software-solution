"use client";

import { Menu } from "lucide-react";
import { cn } from "cn";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { BrandLogo } from "../landing/BrandLogo";
import { NavUser } from "../shared/nav-user";
import { UserRole } from "@/types";
import { DashboardNavMenuItems } from "@/types/dashboard-nav.types";

import {
  ADMIN_NAV_ROUTES,
  BRANCH_MANAGER_NAV_ROUTES,
  CEO_NAV_ROUTES,
  LOAN_OFFICER_NAV_ROUTES,
} from "@/routes";
import { useGetMe } from "@/hooks";

interface DashboardNavbarProps {
  Role: UserRole;
  className?: string;
}

export const dashboardNavRoutes: Partial<
  Record<UserRole, DashboardNavMenuItems>
> = {
  ADMIN: ADMIN_NAV_ROUTES,
  CEO: CEO_NAV_ROUTES,
  BRANCH_MANAGER: BRANCH_MANAGER_NAV_ROUTES,
  LOAN_OFFICER: LOAN_OFFICER_NAV_ROUTES,
};

type MenuItem = DashboardNavMenuItems[number];

const DashboardNavbar = ({ Role, className }: DashboardNavbarProps) => {
  const { data } = useGetMe();

  const user = data?.user;

  console.log(user);
  

  const menu = dashboardNavRoutes[Role];

  return (
    <section className={cn("py-2", className)}>
      {/* Desktop Navbar */}
      <nav className="hidden w-full items-center lg:flex">
        <div className="flex min-w-0 flex-1 items-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5">
              {menu?.map((item) => renderMenuItem(item))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {user && (
          <div className="ml-auto flex shrink-0 items-center justify-end">
            <NavUser
              user={{
                name: user.employee?.name ?? user.email,
                email: user.email,
                profileImage: user.employee?.profileImage ?? "",
                role: user.role,
              }}
            />
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      <div className="block w-full lg:hidden">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <BrandLogo />
          </Link>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="icon" />}>
                <Menu className="size-4" />
              </SheetTrigger>

              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center gap-2">
                      <BrandLogo />
                    </Link>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-2 p-3">
                  <Accordion className="flex w-full flex-col gap-2">
                    {menu?.map((item) => renderMobileMenuItem(item))}
                  </Accordion>
                </div>
              </SheetContent>
            </Sheet>

            {user && (
              <NavUser
                user={{
                  name: user.employee?.name ?? user.email,
                  email: user.email,
                  profileImage: user.employee?.profileImage ?? "",
                  role: user.role,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* Desktop Menu Item */
const renderMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger className="h-8 px-2 py-1 text-xs font-medium text-muted-foreground duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground data-open:bg-primary data-open:text-foreground data-open:hover:bg-primary data-popup-open:bg-primary data-popup-open:text-foreground data-popup-open:hover:bg-primary">
          {item.title}
        </NavigationMenuTrigger>

        <NavigationMenuContent className="w-72 p-1">
          {item.items.map((subItem) => {
            if (!subItem.url) return null;

            return (
              <NavigationMenuLink
                key={subItem.title}
                render={<Link href={subItem.url} />}
                className="group/navigation-menu-link flex w-full flex-row items-center gap-2 rounded-md px-2 py-2 text-xs leading-tight text-muted-foreground no-underline transition-colors duration-300 ease-in-out outline-none select-none hover:bg-primary hover:text-foreground data-active:bg-primary data-active:text-foreground data-active:hover:bg-primary data-active:hover:text-foreground"
              >
                <SubMenuLinkContent item={subItem} />
              </NavigationMenuLink>
            );
          })}
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  if (!item.url) return null;

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        render={<Link href={item.url} />}
        className="group/navigation-menu-link inline-flex h-8 w-max items-center justify-center rounded-md bg-background px-2 py-1 text-xs font-medium text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground data-active:bg-primary data-active:text-foreground data-active:hover:bg-primary data-active:hover:text-foreground"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

/* Mobile Menu Item */
const renderMobileMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="py-1 text-xs font-semibold text-muted-foreground transition-all duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground data-open:bg-primary data-open:text-foreground hover:no-underline">
          {item.title}
        </AccordionTrigger>

        <AccordionContent className="mt-1">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  if (!item.url) return null;

  return (
    <Link
      key={item.title}
      href={item.url}
      className="py-1 text-xs font-semibold text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground focus-visible:bg-primary focus-visible:text-foreground"
    >
      {item.title}
    </Link>
  );
};

/* Submenu Content */
const SubMenuLinkContent = ({ item }: { item: MenuItem }) => {
  return (
    <>
      <div className="shrink-0 text-muted-foreground">
        {item.icon && (
          <item.icon className="size-3.5 transition-colors group-hover/navigation-menu-link:text-foreground" />
        )}
      </div>

      <div className="min-w-0">
        <div className="text-xs font-medium leading-tight">{item.title}</div>
      </div>
    </>
  );
};

/* Mobile Submenu Link */
const SubMenuLink = ({ item }: { item: MenuItem }) => {
  if (!item.url) return null;

  return (
    <Link
      className="group/navigation-menu-link flex flex-row items-center gap-2 rounded-md px-2 py-1.5 text-xs leading-tight text-muted-foreground no-underline transition-colors duration-300 ease-in-out outline-none select-none hover:bg-primary hover:text-foreground focus-visible:bg-primary focus-visible:text-foreground"
      href={item.url}
    >
      <SubMenuLinkContent item={item} />
    </Link>
  );
};

export { DashboardNavbar };
