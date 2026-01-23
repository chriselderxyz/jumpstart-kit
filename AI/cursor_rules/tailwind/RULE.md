---
globs: *.tsx
alwaysApply: false
---
# className Prop Rules

- If the className prop has less than 8 tailwind classes, keep it as a single string
- If the className prop needs to specify more than 8 tailwind classes, use the `cn` helper function (provided by shadcn), located in the lib/ folder
- When using the `cn` helper, split the classes into different strings categorized by style type and labeled by comments. See the example below

ex. `cn` implementation with classes split up by style category:

```
className={cn(
    // Layout
    "inline-flex shrink-0 items-center justify-center gap-2",

    // Style
    "rounded-md text-sm font-medium shadow-md",

    // Overflow and Wraping
    "whitespace-nowrap", // Maybe add overflow something

    // Animation
    "transition-all",

    // Accessibility
    `outline-hidden focus-visible:border-ring focus-visible:ring-[3px]
    focus-visible:ring-ring/50`,

    // Disabled
    "disabled:pointer-events-none disabled:opacity-50",

    // SVG/Icon
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",

    // Variants
    buttonVariants({ variant, size, className }),
)}
```
