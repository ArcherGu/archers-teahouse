<script setup lang="ts">
import Check from '~icons/tabler/check'
import Plus from '~icons/tabler/plus'
import { DIY_ITEMS } from '@/config'
import { changeStep, diyItems, makeStep, teaProps } from '@/store'
import type { CupSize, DiyItems } from '@/types'

const sizes: CupSize[] = ['S', 'M', 'L']

function toggle(item: DiyItems) {
  const index = diyItems.indexOf(item)
  if (index === -1) diyItems.push(item)
  else diyItems.splice(index, 1)
}
</script>

<template>
  <Transition name="slide">
    <div v-if="makeStep === 'DIY'" class="options" role="group" aria-label="小料">
      <button
        v-for="item in DIY_ITEMS"
        :key="item.type"
        :aria-label="item.name"
        :aria-pressed="diyItems.includes(item.type)"
        :title="item.name"
        :style="{ '--tint': item.bgColor }"
        @click="toggle(item.type)"
      >
        <span>
          <Check v-if="diyItems.includes(item.type)" /><Plus v-else />
          <component :is="item.icon" />
        </span>
      </button>
    </div>
  </Transition>
  <Transition name="slide">
    <div v-if="makeStep === 'DIY'" class="options right" role="group" aria-label="杯型">
      <button
        v-for="size in sizes"
        :key="size"
        :aria-pressed="teaProps.cupSize === size"
        @click="teaProps.cupSize = size"
      >
        {{ size }}
      </button>
    </div>
  </Transition>
  <Transition name="rise">
    <button v-if="makeStep === 'DIY'" class="action enjoy-btn" @click="changeStep('ENJOY')">
      享用 <span aria-hidden="true">💕</span>
    </button>
  </Transition>
</template>

<style>
.options {
  position: absolute;
  top: calc(50% - var(--dock) / 2);
  translate: 0 -50%;
  left: 10px;
  display: grid;
  gap: clamp(0px, 1cqh, 8px);
}
.options button {
  width: 52px;
  height: 44px;
}
.options span {
  width: 100%;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  border-radius: 8px;
  color: #576474;
  background: color-mix(in srgb, var(--tint) 17%, white);
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.options [aria-pressed='true'] span {
  background: var(--tint);
  color: white;
  box-shadow: 0 4px 10px color-mix(in srgb, var(--tint) 30%, transparent);
}
.options .icon {
  width: 22px;
  height: 22px;
}
.options.right {
  gap: 10px;
}
.options.right button {
  width: 44px;
  border: 2.5px solid #a1a9b4;
  color: #717d8d;
  font-size: 19px;
  border-radius: 50%;
}
.options.right [aria-pressed='true'] {
  border-color: currentColor;
  color: #374151;
  background: #ffffff55;
}
.action.enjoy-btn {
  background: #a78bfa;
}
.enjoy-btn span {
  position: absolute;
  top: 4px;
  right: 8px;
  font-size: 18px;
}
@container (height < 340px) {
  .options {
    top: 50%;
    gap: 0;
  }
  .options button {
    height: 38px;
  }
  .options.right {
    gap: 4px;
  }
}
</style>
