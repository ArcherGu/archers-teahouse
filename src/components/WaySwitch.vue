<script setup lang="ts">
const value = defineModel<boolean>('value', { required: true })
</script>

<template>
  <div class="way-switch" role="group" aria-label="取茶方式" :class="{ pickup: value }">
    <button :aria-pressed="!value" @click="value = false">外送</button>
    <button :aria-pressed="value" @click="value = true">自取</button>
  </div>
</template>

<style>
.way-switch {
  position: absolute;
  right: 14px;
  top: calc(50% + var(--top) / 2);
  transform: translateY(-50%);
  display: flex;
  background: #e8ebef;
  border-radius: 7px;
  padding: 3px;
  font-size: 14px;
}
.way-switch::before {
  content: '';
  position: absolute;
  inset: 3px 50% 3px 3px;
  border-radius: 5px;
  box-shadow: 0 2px 4px #17556630;
  background: var(--cyan);
  transition: transform 0.22s;
}
.pickup::before {
  transform: translateX(100%);
}
.way-switch button {
  position: relative;
  height: 32px;
  width: 48px;
}
.way-switch [aria-pressed='true'] {
  color: white;
  font-weight: 600;
}
@media (max-height: 640px) {
  .way-switch {
    top: calc(23px + var(--top));
  }
}
</style>
