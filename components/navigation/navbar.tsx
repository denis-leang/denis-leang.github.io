"use client";

import {
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarItem,
  NavbarBrand,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Link } from "@heroui/link";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useState } from "react";

import { RabbitIcon } from "../icons/general-icons";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <>
      <NextUINavbar
        isBordered
        className="bg-primary-900"
        isMenuOpen={isMenuOpen}
        maxWidth="xl"
        position="sticky"
        onMenuOpenChange={setIsMenuOpen}
      >
        <NavbarContent className="flex-[1]" justify="start">
          <NavbarBrand as="li" className="gap-3 max-w-fit">
            <NextLink
              className="flex justify-start items-center gap-1"
              href="/"
            >
              <RabbitIcon />
              <p className="font-bold text-inherit">denis.leang</p>
            </NextLink>
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent className="hidden md:flex flex-[4]" justify="center">
          <ul className="bg-primary-700 border-primary-600 flex gap-8 lg:gap-12 justify-start h-[70%] items-center rounded-full border-2 ">
            {siteConfig.navItems.map((item, index) => (
              <NavbarItem
                key={item.href}
                className={clsx(
                  "flex items-center justify-center",
                  index === 0 ? "pl-4" : "",
                  index === siteConfig.navItems.length - 1 ? "pr-4" : "",
                )}
                isActive={isActive(item.href)}
              >
                <NextLink
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={clsx(
                    linkStyles({ color: "foreground" }),
                    "text-center font-bold hover:text-primary-300",
                    isActive(item.href) && "underline underline-offset-4",
                  )}
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </NavbarItem>
            ))}
          </ul>
        </NavbarContent>

        <NavbarContent className="hidden md:flex flex-[1]" justify="end">
          <NavbarItem className="flex gap-2">
            <ThemeSwitch />
          </NavbarItem>
        </NavbarContent>

        <NavbarContent className="md:hidden basis-1 pl-4" justify="end">
          <ThemeSwitch />
          <NavbarMenuToggle />
        </NavbarContent>

        <NavbarMenu>
          <div className="mx-4 mt-2 flex flex-col gap-2">
            {siteConfig.navItems.map((item) => (
              <NavbarMenuItem key={item.href} isActive={isActive(item.href)}>
                <Link
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={clsx(
                    "text-foreground",
                    isActive(item.href) && "font-bold underline",
                  )}
                  href={item.href}
                  size="lg"
                  onPress={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </NavbarMenuItem>
            ))}
          </div>
        </NavbarMenu>
      </NextUINavbar>
    </>
  );
};
