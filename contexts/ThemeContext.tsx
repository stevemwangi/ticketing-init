"use client"

import type React from "react"
import { createContext, useContext, useEffect } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"

type Theme = "light" | "dark"
type ColorScheme = "orange" | "blue" | "green" | "purple" | "pink"

interface ThemeContextType {
  theme: Theme
  colorScheme: ColorScheme
  setTheme: (theme: Theme) => void
  setColorScheme: (colorScheme: ColorScheme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useLocalStorage<Theme>("theme", "light")
  const [colorScheme, setColorSchemeState] = useLocalStorage<ColorScheme>("colorScheme", "orange")

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  const setTheme = (theme: Theme) => {
    setThemeState(theme)
  }

  const setColorScheme = (colorScheme: ColorScheme) => {
    setColorSchemeState(colorScheme)
    document.documentElement.style.setProperty("--primary-color", getColorValue(colorScheme))
  }

  const toggleTheme = () => {
    setThemeState(theme === "light" ? "dark" : "light")
  }

  // Set initial color scheme
  useEffect(() => {
    document.documentElement.style.setProperty("--primary-color", getColorValue(colorScheme))
  }, [colorScheme])

  return (
    <ThemeContext.Provider value={{ theme, colorScheme, setTheme, setColorScheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

function getColorValue(colorScheme: ColorScheme): string {
  switch (colorScheme) {
    case "orange":
      return "#f97316"
    case "blue":
      return "#3b82f6"
    case "green":
      return "#22c55e"
    case "purple":
      return "#8b5cf6"
    case "pink":
      return "#ec4899"
    default:
      return "#f97316"
  }
}

