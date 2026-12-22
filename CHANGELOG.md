# IFEX Viewer Changelog

## v1.6.0 (2026-12-22)

### Features

- Customize the look of the viewer ([#151](https://github.com/COVESA/ifex-viewer/pull/151)):
  - Choose a `light`, `dark` or `auto` (system preference) color mode via the `colorMode` property / `color-mode` attribute. Default is `light`.
  - Style the viewer with `--ifex-*` CSS custom properties for primary color, font family, border radius, light and dark surfaces, and badge colors.
  - Replace the IFEX logo via the `logo` slot or hide it via the `hideLogo` property / `hide-logo` attribute.
- Add a customization panel to the playground that copies the resulting CSS ([#151](https://github.com/COVESA/ifex-viewer/pull/151)).

### Improvements

- Reduce the viewer bundle size by precompiling schema validation and excluding development code ([#154](https://github.com/COVESA/ifex-viewer/pull/154)).

### Bug Fixes

- Show validation errors on root, namespace, and interface properties, and prevent errors from appearing on unrelated nodes ([#155](https://github.com/COVESA/ifex-viewer/pull/155)).

## v1.5.0 (2026-12-21)

### Features

- Configure the keyboard shortcut for focusing sidenav search by platform via the `searchShortcut` property ([#129](https://github.com/COVESA/ifex-viewer/pull/129)).

### Bug Fixes

- Improve keyboard and screen-reader accessibility across the viewer, including navigation, tabs, and controls ([#140](https://github.com/COVESA/ifex-viewer/pull/140)).
- Prevent prototype pollution when merging layers containing unsafe YAML keys or names ([#100](https://github.com/COVESA/ifex-viewer/pull/100)).
- Avoid crashes when a specification contains a non-array namespaces value ([#102](https://github.com/COVESA/ifex-viewer/pull/102)).
- Remove the mouseup listener after each sidenav resize interaction ([#101](https://github.com/COVESA/ifex-viewer/pull/101)).

## v1.4.0 (2025-10-10)

### Features

- Add button to toggle between pretty view and yaml view on each detail page ([#55](https://github.com/COVESA/ifex-viewer/pull/55))
- Upgraded dependencies ([#55](https://github.com/COVESA/ifex-viewer/pull/55))

## v1.3.0 (2025-09-30)

### Features

- Add button to copy the current active node content as YAML (e.g. the currently open method) ([#50](https://github.com/COVESA/ifex-viewer/pull/50))

## v1.2.0 (2025-09-03)

### Features

- Selected nodes are kept open when specification input files are updated and node still exists ([#33](https://github.com/COVESA/ifex-viewer/pull/33))
- Sidenav position is now configurable via property `layout.sidenavPosition`. Default value is `left` ([#34](https://github.com/COVESA/ifex-viewer/pull/34))
- Sidenav position can be changed by the user via a button in the header ([#34](https://github.com/COVESA/ifex-viewer/pull/34))

## Bug Fixes

- Fix to prevent sharing pinia state between multiple viewer instances on the same page ([#37](https://github.com/COVESA/ifex-viewer/pull/37))
- Improved responsiveness of `ErrorNotification` component ([#37](https://github.com/COVESA/ifex-viewer/pull/37))

## v1.1.0 (2025-08-20)

### Features

- Updated the IFEX logo ([#15](https://github.com/COVESA/ifex-viewer/pull/15))
- Resolve complex datatype linking by supporting AST path resolution ([#17](https://github.com/COVESA/ifex-viewer/pull/17))
- Upgraded dependencies ([#16](https://github.com/COVESA/ifex-viewer/pull/16),[#18](https://github.com/COVESA/ifex-viewer/pull/18) & [#19](https://github.com/COVESA/ifex-viewer/pull/19))

## v1.0.0 (2025-07-15)

Welcome to the initial release of the IFEX Viewer, a powerful web component designed to visualize API specifications created with the Interface Exchange Framework (IFEX).

### Features

- **Core IDL Support**: Implemented support for the IFEX Core IDL, allowing the viewer to render all elements specified in the IFEX Core IDL.
- **Web Component**: Developed the viewer as a web component, enabling easy integration into various frameworks.
- **IFEX Layer Support**: Supports viewing different ifex layers, like custom and deployment layers.
- **Validation and Error Visualization**: The viewer validates the Core Layer based on the IFEX Core IDL and visualizes any validation errors directly in the UI, enhancing the developer experience when working with your IFEX API specifications.

This release marks the beginning of a robust tool designed to simplify and enhance the visualization of API specifications within the IFEX framework. Enjoy exploring and integrating the IFEX Viewer into your projects!
