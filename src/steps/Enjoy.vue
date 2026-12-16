<script setup lang="ts">
import { ENJOY_BG_COLOR } from '@/config'
import { bgColor, changeBgColor, makeStep } from '@/store'
</script>

<template>
  <Transition name="rise">
    <div v-if="makeStep === 'ENJOY'" class="swatches" role="group" aria-label="背景色">
      <button
        v-for="{ color, name } in ENJOY_BG_COLOR"
        :key="color"
        :style="{ '--swatch': color }"
        :aria-label="name"
        :title="name"
        :aria-pressed="color === bgColor"
        @click="changeBgColor(color)"
      />
    </div>
  </Transition>
</template>

<style>
.swatches {
  position: absolute;
  inset: auto 0 var(--button-bottom);
  display: flex;
  justify-content: center;
}
.swatches button {
  width: min(12cqw, 42px);
  height: 44px;
}
.swatches button::before {
  content: '';
  width: 22px;
  height: 22px;
  border: 2px solid white;
  border-radius: 50%;
  background: var(--swatch);
  box-shadow: 0 2px 5px #1112;
  transition: transform 0.18s;
}
.swatches [aria-pressed='true']::before {
  outline: 2px solid #485468;
  transform: scale(1.12);
}
</style>
