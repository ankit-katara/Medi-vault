import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const components = [
  {
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    description: "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
];

export default function Navigation() {
  return (
    <div className="flex justify-center mt-3 px-4">
      <NavigationMenu className="w-full max-w-6xl">
        <NavigationMenuList className="flex flex-wrap justify-between">
          {/* Corporate Section */}
          <NavigationMenuItem>
            <NavigationMenuTrigger className="text-blue-800 font-bold hover:text-red-600">
            Features
            </NavigationMenuTrigger>
            <NavigationMenuContent className="bg-white shadow-md rounded-md hover:cursor-pointer">
              <ul className="grid w-[150px] gap-3 p-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 ">
                {components.map((component) => (
                  <li>{component.title}</li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Provider Section */}
          <NavigationMenuItem>
            <NavigationMenuTrigger className="text-blue-800 font-bold hover:text-red-600">
              Shop
            </NavigationMenuTrigger>
            <NavigationMenuContent className="bg-white shadow-md rounded-md hover:cursor-pointer">
              <ul className="grid w-[150px] gap-3 p-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 ">
                {components.map((component) => (
                  <li>{component.title}</li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {/* Security Section */}
          <NavigationMenuItem>
            <NavigationMenuTrigger className="text-blue-800 font-bold hover:text-red-600 hover:cursor-pointer">
              Connect us
            </NavigationMenuTrigger>
          </NavigationMenuItem>


          {/* Login & Signup */}
          <NavigationMenuItem>
            <Link href="/book-appointment" passHref legacyBehavior>
              <NavigationMenuLink>
                <Button
                  variant="outline"
                  className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-white hover:text-blue-600 w-full sm:w-auto"
                >
                 Book an appointment
                </Button>
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
