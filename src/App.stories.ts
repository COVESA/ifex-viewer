import type { Meta, StoryObj } from '@storybook/vue3-vite';

import App from './App.vue';
import { customLayerSpecificationItemMock, specificationItemMock, specificationMockWithValidationErrors, specificationWithTwoDocs } from './tests/mocks/specification';

const meta: Meta<typeof App> = {
  component: App,
};

export default meta;
type Story = StoryObj<typeof App>;

export const Primary: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [specificationItemMock],
  },
};

export const WithValidationErrors: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [{ ...specificationItemMock, content: specificationMockWithValidationErrors }],
  },
};

export const WithMultipleLayers: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [{ ...specificationItemMock, content: specificationWithTwoDocs }, customLayerSpecificationItemMock],
  },
};

export const NoFiles: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [],
  },
};

export const PartiallyEmptyFile: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [{ ...specificationItemMock, content: specificationWithTwoDocs }, null as any],
  },
};

export const SidenavRight: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [{ ...specificationItemMock, content: specificationWithTwoDocs }, null as any],
    layout: {
      sidenavPosition: 'right',
    },
  },
};

export const DarkColorMode: Story = {
  render: args => ({
    components: { App },
    setup() {
      return { args };
    },
    template: '<App v-bind="args" />',
  }),
  args: {
    specifications: [specificationItemMock],
    colorMode: 'dark',
  },
};

export const CustomTheme: Story = {
  render: args => ({
    components: { App },
    setup() {
      // Deliberately loud colors so every customized token is easy to spot against the default theme
      const themeStyle = {
        '--ifex-color-primary': '#d6336c',
        '--ifex-font-family': 'Georgia, serif',
        '--ifex-border-radius': '1.5rem',
        '--ifex-content-background': '#fff8e1',
        '--ifex-sidenav-background': '#e3f2fd',
        '--ifex-border-color': '#d6336c',
        '--ifex-dark-content-background': '#1e1b4b',
        '--ifex-dark-sidenav-background': '#312e81',
        '--ifex-dark-border-color': '#f472b6',
        '--ifex-badge-method-background': '#ff6f00',
        '--ifex-badge-method-color': '#ffffff',
        '--ifex-badge-event-background': '#00c853',
        '--ifex-badge-event-color': '#003300',
        '--ifex-badge-struct-background': '#6200ea',
        '--ifex-badge-struct-color': '#ffffff',
        '--ifex-badge-namespace-background': '#00b8d4',
        '--ifex-badge-namespace-color': '#002f36',
        '--ifex-badge-interface-background': '#aeea00',
        '--ifex-badge-interface-color': '#1b2600',
        '--ifex-badge-enumeration-background': '#ffd600',
        '--ifex-badge-enumeration-color': '#3e3400',
        '--ifex-badge-typedef-background': '#c51162',
        '--ifex-badge-typedef-color': '#ffffff',
        '--ifex-badge-property-background': '#ff8a80',
        '--ifex-badge-property-color': '#4a0000',
        '--ifex-badge-primitive-type-background': '#1de9b6',
        '--ifex-badge-primitive-type-color': '#00332a',
        '--ifex-badge-complex-type-background': '#651fff',
        '--ifex-badge-complex-type-color': '#ffffff',
      };
      return { args, themeStyle };
    },
    template: '<div :style="themeStyle"><App v-bind="args"><template #logo><strong>ACME APIs</strong></template></App></div>',
  }),
  args: {
    specifications: [specificationItemMock],
  },
};
