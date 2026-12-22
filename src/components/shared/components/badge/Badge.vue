<!--
SPDX-License-Identifier: Apache-2.0
SPDX-FileCopyrightText: © 2025 Mercedes-Benz Tech Innovation GmbH
-->
<template>
  <component :is="as" :type="as === 'button' ? 'button' : undefined" :class="classes" :data-testid="`badge-${type}`">
    <template v-if="requiresSlot">
      <span class="block text-ellipsis text-nowrap overflow-hidden">
        <slot></slot>
      </span>
    </template>
    <span v-else class="text-ellipsis text-nowrap overflow-hidden">{{ label }}</span>
  </component>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { BadgeType, BadgeSize, BadgeProps } from './types';

const props = withDefaults(defineProps<BadgeProps>(), { size: 'm', type: 'primary', as: 'div' });

const stylesMap: {
  base: string;
  type: Record<BadgeType, string>;
  size: Record<BadgeSize, string>;
} = {
  base: 'tracking-wide flex justify-center items-center rounded-xl text-center text-base px-4 max-w-full min-w-0',
  type: {
    primary: 'bg-primary text-white',
    secondary: 'bg-gray-500 text-gray-100',
    method: 'bg-badge-method-bg text-badge-method-text',
    event: 'bg-badge-event-bg text-badge-event-text',
    struct: 'bg-badge-struct-bg text-badge-struct-text dark:bg-badge-struct-bg-dark dark:text-badge-struct-text-dark',
    interface: 'bg-badge-interface-bg text-badge-interface-text',
    namespace: 'bg-badge-namespace-bg text-badge-namespace-text',
    primitiveType: 'bg-badge-primitive-type-bg text-badge-primitive-type-text',
    complexType: 'bg-badge-complex-type-bg text-badge-complex-type-text dark:bg-badge-complex-type-bg-dark dark:text-badge-complex-type-text-dark',
    enumeration: 'bg-badge-enumeration-bg text-badge-enumeration-text',
    typedef: 'bg-badge-typedef-bg text-badge-typedef-text',
    property: 'bg-badge-property-bg text-badge-property-text',
  },
  size: { s: 'h-5 text-xs', m: 'h-6 text-sm', l: 'h-7 text-base' },
};

const requiresSlot = computed(() => {
  const badgeType = props.type;
  return badgeType === 'primary' || badgeType === 'primitiveType' || badgeType === 'complexType' || badgeType === 'secondary';
});

const classes = computed(() => {
  const { base, type, size } = stylesMap;

  const classes = [base];

  const typesClass = type[props.type];
  if (typesClass) {
    classes.push(typesClass);
  }

  const sizeClass = size[props.size];
  if (sizeClass) {
    classes.push(sizeClass);
  }

  return classes.join(' ');
});

const label = computed(() => {
  switch (props.type) {
    case 'interface':
      return 'Interface';
    case 'namespace':
      return 'Namespace';
    case 'event':
      return 'Event';
    case 'method':
      return 'Method';
    case 'struct':
      return 'Struct';
    case 'enumeration':
      return 'Enumeration';
    case 'typedef':
      return 'Typedef';
    case 'property':
      return 'Property';
    case 'primary':
    case 'secondary':
    default:
      return '';
  }
});
</script>
