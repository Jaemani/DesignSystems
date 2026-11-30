/* Tailwind preset for the Pages design system.

   Every value points at the CSS custom property rather than a literal, so a theme,
   mode or brand switch at runtime moves the utilities with it — `bg-surface-1` is
   correct in dark, light, Editorial and every brand without a rebuild.

     // tailwind.config.js
     module.exports = { presets: [require('./integrations/tailwind/pages-preset')] };

   Link styles.css as normal; this preset does not replace it. The preset gives you
   utilities that speak the system's names; styles.css gives you the tokens they read
   and the .jp-* component classes.

   darkMode is 'class' here because tokens/semantic.css carries a .light alias
   alongside [data-theme]. If your app sets the attribute instead, change this to
   ['selector', '[data-theme="light"]'] and drop the class. */

module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        'canvas-inset': 'var(--canvas-inset)',
        'surface-1': 'var(--surface-1)',
        'surface-2': 'var(--surface-2)',
        'surface-3': 'var(--surface-3)',
        border: {
          DEFAULT: 'var(--border)',
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          faint: 'var(--text-faint)',
          inverse: 'var(--text-inverse)',
          'on-accent': 'var(--text-on-accent)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          active: 'var(--accent-active)',
          text: 'var(--accent-text)',
          quiet: 'var(--accent-quiet)',
          border: 'var(--accent-border)',
          emphasis: 'var(--accent-emphasis)',
        },
        success: { DEFAULT: 'var(--success)', text: 'var(--success-text)', quiet: 'var(--success-quiet)' },
        warning: { DEFAULT: 'var(--warning)', text: 'var(--warning-text)', quiet: 'var(--warning-quiet)' },
        danger:  { DEFAULT: 'var(--danger)',  text: 'var(--danger-text)',  quiet: 'var(--danger-quiet)' },
        info:    { DEFAULT: 'var(--info)',    text: 'var(--info-text)',    quiet: 'var(--info-quiet)' },
        neutral: { quiet: 'var(--neutral-quiet)' },
        chart: {
          1: 'var(--chart-1)', 2: 'var(--chart-2)', 3: 'var(--chart-3)',
          4: 'var(--chart-4)', 5: 'var(--chart-5)',
        },
        code: { bg: 'var(--code-bg)', text: 'var(--code-text)' },
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif)',
        mono: 'var(--font-mono)',
        display: 'var(--font-display)',
        label: 'var(--font-label)',
      },
      fontSize: {
        '2xs': 'var(--text-2xs)', xs: 'var(--text-xs)', sm: 'var(--text-sm)',
        base: 'var(--text-base)', md: 'var(--text-md)', lg: 'var(--text-lg)',
        xl: 'var(--text-xl)', '2xl': 'var(--text-2xl)', '3xl': 'var(--text-3xl)',
        '4xl': 'var(--text-4xl)', '5xl': 'var(--text-5xl)', '6xl': 'var(--text-6xl)',
      },
      spacing: {
        0.5: 'var(--space-0-5)', 1: 'var(--space-1)', 1.5: 'var(--space-1-5)',
        2: 'var(--space-2)', 2.5: 'var(--space-2-5)', 3: 'var(--space-3)',
        3.5: 'var(--space-3-5)', 4: 'var(--space-4)', 5: 'var(--space-5)',
        6: 'var(--space-6)', 7: 'var(--space-7)', 8: 'var(--space-8)',
        10: 'var(--space-10)', 12: 'var(--space-12)', 14: 'var(--space-14)',
        16: 'var(--space-16)', 20: 'var(--space-20)', 24: 'var(--space-24)',
        'card-pad': 'var(--card-pad)', 'page-x': 'var(--page-pad-x)', 'page-y': 'var(--page-pad-y)',
        section: 'var(--section-gap)', stack: 'var(--stack)',
      },
      borderRadius: {
        none: 'var(--radius-none)', chip: 'var(--radius-chip)', field: 'var(--radius-field)',
        control: 'var(--radius-control)', card: 'var(--radius-card)', media: 'var(--radius-media)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        1: 'var(--shadow-1)', 2: 'var(--shadow-2)', 3: 'var(--shadow-3)', lip: 'var(--shadow-lip)',
      },
      maxWidth: {
        prose: 'var(--prose-max)', content: 'var(--content-max)',
        measure: 'var(--measure-prose)', narrow: 'var(--measure-narrow)', caption: 'var(--measure-caption)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)', 'in-out': 'var(--ease-in-out)',
      },
      transitionDuration: {
        instant: 'var(--duration-instant)', fast: 'var(--duration-fast)',
        base: 'var(--duration-base)', slow: 'var(--duration-slow)',
      },
      screens: { sm: '480px', md: '720px', lg: '1024px', xl: '1280px' },
      minHeight: { tap: 'var(--tap-min)' },
    },
  },
};
