<!--
SPDX-License-Identifier: Apache-2.0
SPDX-FileCopyrightText: © 2025 Mercedes-Benz Tech Innovation GmbH
-->
<template>
  <div role="tablist" aria-label="Specification view" class="bg-gray-200 dark:bg-gray-800 p-[3px] rounded-md flex relative h-10">
    <div class="slider absolute inset-y-[3px] inset-x-[3px] bg-gray-100 dark:bg-gray-700 rounded-md shadow-md transition-all duration-500 ease-out" :style="sliderStyle"></div>
    <button
      v-for="(tab, index) of tabs"
      :id="`${tabIdPrefix}-tab-${index}`"
      :key="tab"
      ref="tabElements"
      type="button"
      class="cursor-pointer relative z-10 rounded-md text-base py-1 px-4 flex-1 tracking-wide transition-colors duration-200 text-ellipsis text-nowrap overflow-hidden"
      :class="{ 'text-gray-700 dark:text-gray-300 cursor-default': tab === activeTab, 'text-gray-700 dark:text-gray-300': tab !== activeTab }"
      role="tab"
      :aria-selected="tab === activeTab"
      :aria-controls="panelId"
      :tabindex="tab === activeTab ? 0 : -1"
      @click="setActiveTab(tab)"
      @keydown="onKeydown($event, index)"
    >
      {{ tab }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { TabsProps } from './types.ts';
import { ref, computed, useId, useTemplateRef } from 'vue';

const { tabs, idPrefix, panelId } = defineProps<TabsProps>();
const generatedId = useId();
const tabIdPrefix = idPrefix ?? generatedId;
const tabElements = useTemplateRef<HTMLButtonElement[]>('tabElements');

const emits = defineEmits<{ (e: 'tabChanged', tab: string): void }>(); // eslint-disable-line no-unused-vars

const activeTab = ref(tabs[0]);
const activeTabIndex = computed(() => tabs.indexOf(activeTab.value));

const setActiveTab = (tab: string) => {
  activeTab.value = tab;
  emits('tabChanged', tab);
};

const onKeydown = (event: KeyboardEvent, index: number) => {
  let nextIndex: number;
  switch (event.key) {
    case 'ArrowRight':
      nextIndex = (index + 1) % tabs.length;
      break;
    case 'ArrowLeft':
      nextIndex = (index - 1 + tabs.length) % tabs.length;
      break;
    case 'Home':
      nextIndex = 0;
      break;
    case 'End':
      nextIndex = tabs.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  setActiveTab(tabs[nextIndex]);
  tabElements.value?.[nextIndex]?.focus();
};

const sliderStyle = computed(() => ({
  width: `calc(${100 / tabs.length}% - 3px)`,
  transform: `translateX(${activeTabIndex.value * 100}%)`,
}));
</script>
