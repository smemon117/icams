/**
 * Console: the Hallmark "Console" theme expressed as an Astryx theme.
 * Graphite ground in three steps, pale ink, hairline panels, amber for a
 * person (and the one primary control), cool blue for an instrument.
 * Dark only: the landing page renders with mode="dark".
 */
import {defineTheme} from '@astryxdesign/core/theme';

export const consoleTheme = defineTheme({
  name: 'console',

  tokens: {
    '--color-background-body': 'oklch(17% 0.008 250)',
    '--color-background-surface': 'oklch(21% 0.009 250)',
    '--color-background-card': 'oklch(21% 0.009 250)',
    '--color-background-muted': 'oklch(13.5% 0.007 250)',

    '--color-text-primary': 'oklch(95% 0.005 250)',
    '--color-text-secondary': 'oklch(76% 0.01 250)',
    '--color-text-accent': 'oklch(82% 0.15 80)',

    '--color-accent': 'oklch(82% 0.15 80)',
    '--color-on-accent': 'oklch(18% 0.04 75)',

    '--color-border': 'oklch(31% 0.01 250)',
    '--color-border-emphasized': 'oklch(42% 0.012 250)',
    '--color-border-control': 'oklch(42% 0.012 250)',

    '--color-success': 'oklch(76% 0.15 150)',
    '--color-error': 'oklch(70% 0.17 25)',
    '--color-warning': 'oklch(82% 0.15 80)',

    '--focus-outline-color': 'oklch(82% 0.15 80)',
    '--focus-outline-width': '2px',
    '--focus-outline-offset': '2px',

    '--font-family-body': '"Host Grotesk", ui-sans-serif, system-ui, sans-serif',
    '--font-family-heading': '"Host Grotesk", ui-sans-serif, system-ui, sans-serif',
    '--font-family-code': '"Atkinson Hyperlegible Mono", ui-monospace, monospace',

    '--radius-element': '6px',
    '--radius-container': '10px',
    '--radius-page': '10px',
    '--radius-inner': '4px',

    '--text-body-size': '1rem',
    '--text-large-size': '1.25rem',
    '--text-supporting-size': '0.875rem',
    '--text-label-size': '0.875rem',
    '--shadow-low': 'none',
    '--shadow-med': 'none',
    '--shadow-high': 'none',
  },

  // Roles the landing page's own stylesheet reads (Console's Range: diffs,
  // readings, trails). Declared here so every colour lives in the theme.
  localTokens: {
    '--console-paper': 'oklch(17% 0.008 250)',
    '--console-paper-2': 'oklch(21% 0.009 250)',
    '--console-paper-3': 'oklch(13.5% 0.007 250)',
    '--console-ink': 'oklch(95% 0.005 250)',
    '--console-ink-2': 'oklch(83% 0.008 250)',
    '--console-muted': 'oklch(76% 0.01 250)',
    '--console-rule': 'oklch(31% 0.01 250)',
    '--console-rule-2': 'oklch(42% 0.012 250)',
    '--console-amber': 'oklch(82% 0.15 80)',
    '--console-amber-ink': 'oklch(18% 0.04 75)',
    '--console-amber-soft': 'oklch(29% 0.05 80)',
    '--console-cool': 'oklch(77% 0.12 245)',
    '--console-cool-soft': 'oklch(29% 0.05 245)',
    '--console-ok': 'oklch(76% 0.15 150)',
    '--console-ok-soft': 'oklch(24.5% 0.03 150)',
    '--console-bad': 'oklch(72% 0.17 25)',
    '--console-bad-soft': 'oklch(24.5% 0.035 25)',
    '--console-select': 'oklch(82% 0.15 80 / 0.25)',
    '--console-font': '"Host Grotesk", ui-sans-serif, system-ui, sans-serif',
    '--console-mono': '"Atkinson Hyperlegible Mono", ui-monospace, monospace',
    '--console-ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
    '--console-dur-micro': '120ms',
    '--console-dur-short': '220ms',
    '--console-dur-long': '420ms',
  },

  components: {
    button: {
      base: {
        borderRadius: '6px',
        fontWeight: 'var(--font-weight-medium)',
        ':active': {transform: 'scale(0.97)'},
      },
      'variant:secondary': {
        backgroundColor: 'oklch(21% 0.009 250)',
        borderColor: 'oklch(42% 0.012 250)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    heading: {
      base: {
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: '-0.03em',
      },
    },
  },
});
