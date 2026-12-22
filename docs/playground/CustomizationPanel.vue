<!--
SPDX-License-Identifier: Apache-2.0
SPDX-FileCopyrightText: © 2026 Mercedes-Benz Tech Innovation GmbH
-->
<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue';
import { onClickOutside, useClipboard } from '@vueuse/core';
import {
  badgeTokens,
  createDefaultCustomization,
  CustomizationState,
  darkSurfaceTokens,
  generalColorTokens,
  getChangedCustomProperties,
  lightSurfaceTokens,
  toCssSnippet,
} from './customization-options';

const state = defineModel<CustomizationState>({ required: true });

const open = ref(false);
const root = useTemplateRef<HTMLElement>('root');
onClickOutside(root, () => (open.value = false));

const changedProperties = computed(() => getChangedCustomProperties(state.value));
const changeCount = computed(() => {
  const defaults = createDefaultCustomization();
  const optionChanges = [state.value.colorMode !== defaults.colorMode, state.value.hideLogo, !!state.value.logoText.trim()].filter(Boolean).length;
  return optionChanges + Object.keys(changedProperties.value).length;
});

const cssSnippet = computed(() => toCssSnippet(changedProperties.value));
const { copy, copied } = useClipboard({ legacy: true });

const reset = () => {
  state.value = createDefaultCustomization();
};
</script>

<template>
  <div ref="root" class="customize">
    <button type="button" class="customize-toggle" :aria-expanded="open" aria-controls="customize-panel" @click="open = !open">
      Customize<span v-if="changeCount" class="change-count">{{ changeCount }}</span>
      <span aria-hidden="true">{{ open ? '▴' : '▾' }}</span>
    </button>

    <div v-show="open" id="customize-panel" class="customize-panel" role="region" aria-label="Customization options">
      <fieldset>
        <legend>General</legend>
        <label class="row">
          Color mode
          <select v-model="state.colorMode" name="color-mode">
            <option value="docs">Same as docs</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto (system)</option>
          </select>
        </label>
        <label class="row">
          Hide logo
          <input v-model="state.hideLogo" type="checkbox" name="hide-logo" />
        </label>
        <label class="row">
          Custom logo text
          <input v-model="state.logoText" type="text" name="logo-text" placeholder="IFEX logo" :disabled="state.hideLogo" />
        </label>
        <label class="row">
          Font family
          <input v-model="state.fontFamily" type="text" name="font-family" placeholder="e.g. Georgia, serif" />
        </label>
        <label class="row">
          Border radius
          <input v-model="state.borderRadius" type="text" name="border-radius" placeholder="0.375rem" />
        </label>
        <label v-for="token in generalColorTokens" :key="token.variable" class="row" :title="token.variable">
          {{ token.label }}
          <input v-model="state.colors[token.variable]" type="color" :name="token.variable" />
        </label>
      </fieldset>

      <fieldset>
        <legend>Surfaces</legend>
        <div class="surface-grid">
          <span></span>
          <span class="column-title">Light</span>
          <span class="column-title">Dark</span>
          <template v-for="(token, index) in lightSurfaceTokens" :key="token.variable">
            <span>{{ token.label }}</span>
            <input v-model="state.colors[token.variable]" type="color" :name="token.variable" :title="token.variable" :aria-label="`${token.label} (light)`" />
            <input
              v-model="state.colors[darkSurfaceTokens[index].variable]"
              type="color"
              :name="darkSurfaceTokens[index].variable"
              :title="darkSurfaceTokens[index].variable"
              :aria-label="`${token.label} (dark)`"
            />
          </template>
        </div>
      </fieldset>

      <fieldset>
        <legend>Badges</legend>
        <div class="surface-grid">
          <span></span>
          <span class="column-title">Background</span>
          <span class="column-title">Text</span>
          <template v-for="token in badgeTokens" :key="token.label">
            <span>{{ token.label }}</span>
            <input v-model="state.colors[token.background.variable]" type="color" :name="token.background.variable" :title="token.background.variable" :aria-label="token.background.label" />
            <input v-model="state.colors[token.color.variable]" type="color" :name="token.color.variable" :title="token.color.variable" :aria-label="token.color.label" />
          </template>
        </div>
      </fieldset>

      <div class="panel-actions">
        <button type="button" class="panel-button" :disabled="!changeCount" @click="reset">Reset</button>
        <button type="button" class="panel-button" :disabled="!cssSnippet" @click="copy(cssSnippet)">{{ copied ? 'Copied!' : 'Copy CSS' }}</button>
      </div>
      <pre v-if="cssSnippet" class="css-preview">{{ cssSnippet }}</pre>
    </div>
  </div>
</template>

<style scoped>
.customize {
  position: relative;
}

.customize-toggle,
.panel-button {
  background-color: var(--vp-c-gray-3);
  color: var(--vp-badge-info-text);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.3s;
}

.customize-toggle:hover,
.customize-toggle:focus-visible,
.panel-button:hover:not(:disabled) {
  background-color: var(--vp-c-gray-soft);
}

.panel-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.change-count {
  background-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  border-radius: 999px;
  font-size: 0.75rem;
  min-width: 1.25rem;
  padding: 0 0.375rem;
  line-height: 1.25rem;
  text-align: center;
}

.customize-panel {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  z-index: 20;
  width: min(26rem, 90vw);
  max-height: 65vh;
  overflow: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  box-shadow: var(--vp-shadow-3);
}

fieldset {
  flex-shrink: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;
  padding: 0.5rem 0.75rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

legend {
  font-weight: 600;
  padding: 0 0.25rem;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.row input[type='text'],
.row select {
  border: 1px solid var(--vp-input-border-color);
  border-radius: 0.375rem;
  padding: 0.25rem 0.5rem;
  width: 12rem;
}

.row input:disabled {
  opacity: 0.5;
}

.surface-grid {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  column-gap: 1.5rem;
  row-gap: 0.375rem;
}

.column-title {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  text-align: center;
}

input[type='color'] {
  width: 2.5rem;
  height: 1.75rem;
  border: 1px solid var(--vp-input-border-color);
  border-radius: 0.25rem;
  padding: 0;
  cursor: pointer;
  justify-self: center;
}

.panel-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.css-preview {
  /* Prevent the flex column from squeezing the preview when the panel hits its max-height */
  flex-shrink: 0;
  min-height: 6rem;
  max-height: 16rem;
  margin: 0;
  padding: 0.75rem;
  font-size: 0.8rem;
  background-color: var(--vp-c-bg-soft);
  border-radius: 0.375rem;
  overflow: auto;
}
</style>
