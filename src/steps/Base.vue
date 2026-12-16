<script setup lang="ts">
import { computed } from 'vue'
import { changeStep, makeStep, teaProps } from '@/store'
import { BASE_TEA_ITEMS } from '@/config'

const activeIndex = computed(() =>
  BASE_TEA_ITEMS.findIndex((item) => item.type === teaProps.teaType),
)
</script>

<template>
  <Transition name="slide">
    <nav v-if="makeStep === 'BASE'" class="tea-type-selector" aria-label="茶底">
      <div :style="{ '--index': activeIndex }">
        <button
          v-for="item in BASE_TEA_ITEMS"
          :key="item.type"
          :aria-pressed="teaProps.teaType === item.type"
          @click="teaProps.teaType = item.type"
        >
          <component :is="item.icon" />
          {{ item.name }}
        </button>
      </div>
    </nav>
  </Transition>
  <Transition name="rise">
    <button v-if="makeStep === 'BASE'" class="action diy-btn" @click="changeStep('DIY')">
      开始定制
    </button>
  </Transition>
</template>

<style>
.tea-type-selector {
  position: absolute;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  width: var(--rail);
  padding: 8px 9px max(8px, var(--bottom));
  background: #f4f5f7;
  scrollbar-width: none;
  --cell: clamp(54px, 14.8cqh, 84px);
}
.tea-type-selector > div {
  position: relative;
  margin-block: auto;
}
.tea-type-selector > div::before {
  content: '';
  position: absolute;
  width: 100%;
  height: var(--cell);
  transform: translateY(calc(var(--index) * 100%));
  background: white;
  border-radius: 11px;
  box-shadow:
    0 5px 14px #21334516,
    0 1px 4px #2133450a;
  transition: transform 0.28s cubic-bezier(0.22, 0.8, 0.2, 1);
}
.tea-type-selector button {
  position: relative;
  width: 100%;
  height: var(--cell);
  display: flex;
  flex-direction: column;
  gap: clamp(2px, 1cqh, 7px);
  color: #818a98;
  font-size: 15px;
}
.tea-type-selector svg {
  font-size: clamp(20px, 4.5cqh, 26px);
}
.tea-type-selector button[aria-pressed='true'] {
  color: #364254;
  font-weight: 600;
}
.diy-btn {
  margin-left: calc(var(--rail) / 2);
}
</style>
