"use client"

import * as React from "react"
import { Laptop2, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  // We use a ref to store the click coordinates
  const coords = React.useRef({ x: 0, y: 0 });

  /**
   * Captures the pointer event coordinates when the trigger button is pressed.
   * We use onPointerDown on the trigger itself for reliability.
   */
  const handleTriggerPointerDown = (e: React.PointerEvent) => {
    coords.current = { x: e.clientX, y: e.clientY };
  };

  /**
   * Handles changing the theme with a View Transition.
   */
  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    const root = document.documentElement;

    // Set the CSS variables for the transition origin
    root.style.setProperty('--x', `${coords.current.x}px`);
    root.style.setProperty('--y', `${coords.current.y}px`);

    // Check if the View Transitions API is supported
    if (!document.startViewTransition) {
      setTheme(theme);
      return;
    }

    // Start the view transition
    document.startViewTransition(() => {
      setTheme(theme);
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild onPointerDown={handleTriggerPointerDown}>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleThemeChange("light")}>
          <Sun className="mr-2 h-4 w-4" />
          <span>Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          <span>Dark</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("system")}>
          <Laptop2 className="mr-2 size-4" />
          <span>System</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}