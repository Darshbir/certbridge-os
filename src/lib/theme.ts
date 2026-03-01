/**
 * Shared theme constants pulled from the original scaffold.
 * These match the CSS custom properties defined in globals.css
 * and can be used in JS contexts (e.g. tsParticles config, canvas drawing).
 */

export const colors = {
  dark: {
    bg: "#0b1f20",
    surface: "#0f3d3e",
    card: "#162e30",
    primary: "#1b998b",
    primaryHover: "#136f63",
    secondary: "#3aa6b9",
    glow: "#5cd2e6",
    glowSoft: "rgba(92, 210, 230, 0.18)",
    text: "#e6f6f5",
    muted: "#9fd8d5",
    border: "#2a4f50",
    danger: "#e63946",
    amber: "#f4a261",
    purple: "#c084fc",
  },
  light: {
    bg: "#f8fafb",
    surface: "#ffffff",
    card: "#f1f5f9",
    primary: "#0d8a7c",
    primaryHover: "#0a6e63",
    secondary: "#2e8fa0",
    glow: "#0e9bb5",
    glowSoft: "rgba(14, 155, 181, 0.12)",
    text: "#1a2b3c",
    muted: "#5b7a78",
    border: "#d1dfe0",
    danger: "#dc2626",
    amber: "#d97706",
    purple: "#9333ea",
  },
} as const;

export type ThemeMode = "dark" | "light" | "system";
