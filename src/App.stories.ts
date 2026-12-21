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
      const themeStyle = {
        '--ifex-color-primary': '#c2185b',
        '--ifex-content-background': '#fffaf0',
        '--ifex-sidenav-background': '#fde4ec',
        '--ifex-border-color': '#c2185b',
        '--ifex-border-radius': '0',
        '--ifex-font-family': 'Georgia, serif',
        '--ifex-badge-method-background': '#c2185b',
        '--ifex-badge-method-color': '#ffffff',
      };
      return { args, themeStyle };
    },
    template: '<div :style="themeStyle"><App v-bind="args"><template #logo><strong>ACME APIs</strong></template></App></div>',
  }),
  args: {
    specifications: [specificationItemMock],
  },
};
