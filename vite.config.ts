import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths work on both local preview and GitHub project pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
