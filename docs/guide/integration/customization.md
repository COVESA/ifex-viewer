# Customization

Style the IFEX Viewer to match your application. You can:

- switch between a light and a dark [color mode](#color-mode)
- adjust colors, fonts and corners with [CSS custom properties](#css-custom-properties)
- recolor the [element type badges](#badge-colors)
- replace the IFEX logo with your own [branding](#branding)

::: tip
Try the options live in the [Playground](/playground/).
:::

## Color mode

Use the `color-mode` attribute (or the `colorMode` property) to choose a color mode:

| Value | Description |
| --- | --- |
| `light` | Always use the light theme. **Default.** |
| `dark` | Always use the dark theme. |
| `auto` | Follow the user's operating system preference (`prefers-color-scheme`). |

```html
<ifex-viewer color-mode="auto"></ifex-viewer>
```

::: warning
Adding a `dark` class to the `<ifex-viewer>` element has no effect, because the viewer renders inside a shadow root. Use `color-mode` instead.
:::

## CSS custom properties

The viewer reads `--ifex-*` CSS custom properties. Set them on the `<ifex-viewer>` element (or any of its ancestors). Every property is optional; unset properties use the default theme.

```css
ifex-viewer {
  --ifex-color-primary: #c2185b;
  --ifex-font-family: 'Inter', sans-serif;
  --ifex-border-radius: 0;
  --ifex-content-background: #fffaf0;
  --ifex-sidenav-background: #fde4ec;
}
```

### General

These properties apply in both color modes.

| Property | Description | Default |
| --- | --- | --- |
| `--ifex-color-primary` | Accent color, e.g. the selected sidenav item and version badges. | `#28819d` |
| `--ifex-font-family` | Font family of the viewer. | System UI font stack |
| `--ifex-border-radius` | Corner radius of the viewer's outer border. | `0.375rem` |

### Surfaces

Every surface has a light and a dark property. A light property does **not** affect the dark mode and vice versa.

| Light mode property | Dark mode property | Description | Default (light / dark) |
| --- | --- | --- | --- |
| `--ifex-content-background` | `--ifex-dark-content-background` | Background of the detail page. | `#ffffff` / `#262626` |
| `--ifex-sidenav-background` | `--ifex-dark-sidenav-background` | Background of the side navigation. | `#f4f4f4` / `#1a1a1a` |
| `--ifex-border-color` | `--ifex-dark-border-color` | Color of the viewer's outer border. | `#bbbbbb` / `#dbdbdb` |

## Badge colors

Badges label the type of each element (e.g. _Method_, _Struct_). Each badge type has a `background` and a `color` (text) property:

```css
ifex-viewer {
  --ifex-badge-method-background: #c2185b;
  --ifex-badge-method-color: #ffffff;
}
```

| Badge type | Properties | Default background / text |
| --- | --- | --- |
| Method | `--ifex-badge-method-background`, `--ifex-badge-method-color` | `#745f00` / `#fce066` |
| Event | `--ifex-badge-event-background`, `--ifex-badge-event-color` | `#013c6b` / `#66bbfd` |
| Struct | `--ifex-badge-struct-background`, `--ifex-badge-struct-color` | `#262626` / `#bbbbbb` ¹ |
| Interface | `--ifex-badge-interface-background`, `--ifex-badge-interface-color` | `#013c6b` / `#9ad2fe` |
| Namespace | `--ifex-badge-namespace-background`, `--ifex-badge-namespace-color` | `#008dfc` / `#cce8ff` |
| Enumeration | `--ifex-badge-enumeration-background`, `--ifex-badge-enumeration-color` | `#4f4f4f` / `#dbdbdb` |
| Typedef | `--ifex-badge-typedef-background`, `--ifex-badge-typedef-color` | `#696969` / `#f4f4f4` |
| Property | `--ifex-badge-property-background`, `--ifex-badge-property-color` | `#bbbbbb` / `#262626` |
| Primitive datatype | `--ifex-badge-primitive-type-background`, `--ifex-badge-primitive-type-color` | `#0d4013` / `#7ac883` |
| Complex datatype | `--ifex-badge-complex-type-background`, `--ifex-badge-complex-type-color` | `#262626` / `#bbbbbb` ¹ |

¹ By default, the colors are inverted in dark mode. A custom value applies to both modes.

Badge properties apply to both color modes. To use different badge colors per mode, scope them to the color mode yourself:

```css
ifex-viewer[color-mode='dark'] {
  --ifex-badge-method-background: #fce066;
  --ifex-badge-method-color: #463900;
}
```

## Branding

Replace the IFEX logo at the top of the side navigation with the `logo` slot. The slot accepts any content, such as an image, a link or text:

```html
<ifex-viewer>
  <a slot="logo" href="/">
    <img src="/my-company-logo.svg" alt="My Company APIs" style="height: 2.5rem" />
  </a>
</ifex-viewer>
```

To hide the logo, set the `hide-logo` attribute (or the `hideLogo` property):

```html
<ifex-viewer hide-logo></ifex-viewer>
```

::: tip
Slotted content belongs to your page, so style it with your own CSS.
:::
