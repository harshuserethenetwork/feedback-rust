"use client";
import { useTheme } from "next-themes"
import { Button } from "./ui/button";
import { Sun, Moon } from "lucide-react";
export default function ThemeToggle() {

    const { theme, setTheme } = useTheme();

    return (
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === "light" ? <Moon /> : <Sun />}
        </Button>
    )
}