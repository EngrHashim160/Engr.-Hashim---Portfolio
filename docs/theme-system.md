# Dark editorial theme

Charcoal (#0b0d12), graphite surfaces (#141820), off-white text (#f1f3f7), electric blue (#3459ee), and lime (#c0ef78). Shared variables live in src/app/theme.scss. Inter Variable handles body text and Space Grotesk Variable handles headings; both are self-hosted through Fontsource. Font licenses are included in public/fonts.

## Open-source foundations

- Motion: https://motion.dev/docs/react
- Radix Dialog: https://www.radix-ui.com/primitives/docs/components/dialog
- Fontsource: https://fontsource.org/docs/getting-started/variable

## UI research

- shadcn/ui: https://ui.shadcn.com/docs/theming
- Magic UI: https://magicui.design/
- React Bits: https://reactbits.dev/get-started/index

The implementation keeps the existing Sass and Once UI foundation while adding Radix dialogs and a coordinated dark design system. Project quick looks, gallery image previews, and mobile navigation use focus-managed dialogs. Motion handles page entrances, scroll reveals, card interactions, and the project spotlight. Reduced-motion preferences are respected.

Original screenshots and technical workflow maps are retained.
