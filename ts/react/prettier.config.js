/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
  // Prettier settings
  // printWidth: 80,

  // Plugins
  plugins: [
    "@trivago/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss",
    "prettier-plugin-classnames",
    "prettier-plugin-merge",
  ],

  // Sort imports config
  importOrder: [
    "^react",
    "^next",
    "^.(css|scss)$",
    "<THIRD_PARTY_MODULES>",
    "^components/(.*)$",
    "^[./]",
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,

  // Tailwind class sort config
  tailwindStylesheet: "./src/styles/globals.css",
  tailwindFunctions: ["cva", "cn", "clsx", "twMerge"],
};
