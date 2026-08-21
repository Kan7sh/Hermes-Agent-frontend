"use client";

import { useTheme } from "next-themes";
import { Laptop2, Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";

interface ThemeButtonProps {
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

function ThemeButton({ icon, isActive, onClick }: ThemeButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <Button
      variant={isActive ? "default" : "ghost"}
      size="icon"
      onClick={handleClick}
      className="rounded-full h-6 w-6"
    >
      {icon}
    </Button>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="flex border border-muted-foreground/50 rounded-full p-0.5 gap-2"
      role="group"
    >
      <ThemeButton
        icon={<Sun className="h-4 w-4" />}
        isActive={theme === "light"}
        onClick={() => setTheme("light")}
      />

      <ThemeButton
        icon={<Moon className="h-4 w-4" />}
        isActive={theme === "dark"}
        onClick={() => setTheme("dark")}
      />

      <ThemeButton
        icon={<Laptop2 className="h-4 w-4" />}
        isActive={theme === "system"}
        onClick={() => setTheme("system")}
      />
    </div>
  );
}