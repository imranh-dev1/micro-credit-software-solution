"use client";

import { cn } from "cn";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/landing/BrandLogo";
import { CONTACT, NAV_LINKS } from "@/components/landing/landing-data";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { useGetMe } from "@/hooks";
import { NavUser } from "../shared/nav-user";

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { data } = useGetMe();

  const user = data?.data;

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnNavigate = () => setOpen(false);
    window.addEventListener("hashchange", closeOnNavigate);
    return () => window.removeEventListener("hashchange", closeOnNavigate);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 container items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="#home"
          aria-label="MicroCredit — back to top"
          className="shrink-0"
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5">
              {NAV_LINKS.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    href={link.href}
                    aria-current={active === link.href ? "page" : undefined}
                    className={cn(
                      "px-3 py-2 text-xs font-medium transition-colors duration-300 ease-in-out text-muted-foreground hover:bg-primary hover:text-foreground data-active:bg-primary data-active:hover:bg-primary data-active:hover:text-foreground",
                      active === link.href ? "bg-primary text-foreground" : "",
                    )}
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <NavUser
              user={{
                name: user.employee?.name ?? user.email,
                email: user.email,
                profileImage: user.employee?.profileImage ?? "",
                role: user.role,
              }}
            />
          ) : (
            <>
              <Link
                href={`mailto:${CONTACT.email}`}
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "text-xs font-medium",
                })}
              >
                Contact Me
              </Link>
              <Link
                href="/login"
                className={buttonVariants({
                  size: "sm",
                  className: "text-xs font-medium",
                })}
              >
                Login
              </Link>
            </>
          )}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
              />
            }
          >
            <Menu className="size-4" />
          </SheetTrigger>
          <SheetContent className="gap-0 p-0">
            <SheetHeader className="border-b border-border p-4">
              <SheetTitle>
                <BrandLogo />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col p-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "border-b border-border py-3.5 text-sm font-medium transition-colors duration-300 ease-in-out text-muted-foreground hover:bg-primary hover:text-foreground",
                    active === link.href ? "bg-primary text-foreground" : "",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-2">
                {!user && (
                  <>
                    <Link
                      href={`mailto:${CONTACT.email}`}
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full text-xs font-semibold",
                      })}
                    >
                      Contact Me
                    </Link>
                    <Link
                      href="/login"
                      className={buttonVariants({
                        className: "w-full text-xs font-semibold",
                      })}
                    >
                      Login
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default Navbar;
