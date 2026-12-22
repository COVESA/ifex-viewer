/**
 * SPDX-License-Identifier: Apache-2.0
 * SPDX-FileCopyrightText: © 2026 Mercedes-Benz Tech Innovation GmbH
 */

// Mirrors the public --ifex-* tokens and their defaults defined in src/style.css.

export type PlaygroundColorMode = 'docs' | 'light' | 'dark' | 'auto';

export interface ColorToken {
  variable: string;
  label: string;
  defaultValue: string;
}

export interface BadgeToken {
  label: string;
  background: ColorToken;
  color: ColorToken;
}

export interface CustomizationState {
  colorMode: PlaygroundColorMode;
  hideLogo: boolean;
  logoText: string;
  fontFamily: string;
  borderRadius: string;
  colors: Record<string, string>;
}

export const FONT_FAMILY_VARIABLE = '--ifex-font-family';
export const BORDER_RADIUS_VARIABLE = '--ifex-border-radius';

export const generalColorTokens: ColorToken[] = [{ variable: '--ifex-color-primary', label: 'Primary color', defaultValue: '#28819d' }];

export const lightSurfaceTokens: ColorToken[] = [
  { variable: '--ifex-content-background', label: 'Content background', defaultValue: '#ffffff' },
  { variable: '--ifex-sidenav-background', label: 'Sidenav background', defaultValue: '#f4f4f4' },
  { variable: '--ifex-border-color', label: 'Border color', defaultValue: '#bbbbbb' },
];

export const darkSurfaceTokens: ColorToken[] = [
  { variable: '--ifex-dark-content-background', label: 'Content background', defaultValue: '#262626' },
  { variable: '--ifex-dark-sidenav-background', label: 'Sidenav background', defaultValue: '#1a1a1a' },
  { variable: '--ifex-dark-border-color', label: 'Border color', defaultValue: '#dbdbdb' },
];

const badge = (type: string, label: string, background: string, color: string): BadgeToken => ({
  label,
  background: { variable: `--ifex-badge-${type}-background`, label: `${label} background`, defaultValue: background },
  color: { variable: `--ifex-badge-${type}-color`, label: `${label} text`, defaultValue: color },
});

export const badgeTokens: BadgeToken[] = [
  badge('method', 'Method', '#745f00', '#fce066'),
  badge('event', 'Event', '#013c6b', '#66bbfd'),
  badge('struct', 'Struct', '#262626', '#bbbbbb'),
  badge('interface', 'Interface', '#013c6b', '#9ad2fe'),
  badge('namespace', 'Namespace', '#008dfc', '#cce8ff'),
  badge('enumeration', 'Enumeration', '#4f4f4f', '#dbdbdb'),
  badge('typedef', 'Typedef', '#696969', '#f4f4f4'),
  badge('property', 'Property', '#bbbbbb', '#262626'),
  badge('primitive-type', 'Primitive type', '#0d4013', '#7ac883'),
  badge('complex-type', 'Complex type', '#262626', '#bbbbbb'),
];

const allColorTokens: ColorToken[] = [
  ...generalColorTokens,
  ...lightSurfaceTokens,
  ...darkSurfaceTokens,
  ...badgeTokens.flatMap(({ background, color }) => [background, color]),
];

export const createDefaultCustomization = (): CustomizationState => ({
  colorMode: 'docs',
  hideLogo: false,
  logoText: '',
  fontFamily: '',
  borderRadius: '',
  colors: Object.fromEntries(allColorTokens.map(({ variable, defaultValue }) => [variable, defaultValue])),
});

/**
 * Returns only the CSS custom properties that differ from the viewer's defaults.
 */
export const getChangedCustomProperties = (state: CustomizationState): Record<string, string> => {
  const properties: Record<string, string> = {};

  for (const { variable, defaultValue } of allColorTokens) {
    const value = state.colors[variable];
    if (value && value.toLowerCase() !== defaultValue) {
      properties[variable] = value;
    }
  }

  if (state.fontFamily.trim()) {
    properties[FONT_FAMILY_VARIABLE] = state.fontFamily.trim();
  }

  if (state.borderRadius.trim()) {
    properties[BORDER_RADIUS_VARIABLE] = state.borderRadius.trim();
  }

  return properties;
};

export const toCssSnippet = (properties: Record<string, string>): string => {
  const declarations = Object.entries(properties).map(([variable, value]) => `  ${variable}: ${value};`);
  return declarations.length ? `ifex-viewer {\n${declarations.join('\n')}\n}` : '';
};
