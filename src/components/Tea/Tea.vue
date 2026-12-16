<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { BASE_TEA_ITEMS, CUP_HEIGHT } from '@/config'
import { bgColor, diyItems, makeStep, teaProps } from '@/store'
import logo from '@/assets/logo.png'
import qr from '@/assets/qr.png'
import slogan from '@/assets/slogan.png'
import { drawTea, postcard, type Scene } from './tea'

function image(url: string) {
  const img = new Image()
  img.src = url
  return img
}

const images = { logo: image(logo), qr: image(qr), slogan: image(slogan) }
const canvas = ref<HTMLCanvasElement>()
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const observer = new ResizeObserver(resize)
let frame = 0
let last = 0
let time = 0
let height = CUP_HEIGHT[teaProps.cupSize]
let tilt = 0
let speed = 0
let pointer: number | undefined
let lastX = 0
let width = 0
let available = 0

function scene(): Scene {
  return {
    type: teaProps.teaType,
    height,
    items: diyItems,
    time,
    tilt,
    enjoy: makeStep.value === 'ENJOY',
  }
}

function resize() {
  const el = canvas.value
  if (!el) return
  width = el.clientWidth
  available = el.clientHeight
  const density = Math.min(3, window.devicePixelRatio || 1)
  el.width = Math.round(width * density)
  el.height = Math.round(available * density)
  redraw()
}

function render() {
  const el = canvas.value
  if (!el || !width || !available) return
  const ctx = el.getContext('2d')!
  ctx.setTransform(el.width / width, 0, 0, el.height / available, 0, 0)
  ctx.clearRect(0, 0, width, available)
  // Leave room above the rim for the straw and lemon, including on short phones.
  const zoom = Math.min(1.12, width / 350, available / 490)
  ctx.translate(width / 2, available / 2 - (height * zoom) / 2)
  ctx.scale(zoom, zoom)
  drawTea(ctx, scene(), images.slogan)
}

function animate(now: number) {
  frame = 0
  if (document.hidden) return
  const target = CUP_HEIGHT[teaProps.cupSize]
  const idle = pointer === undefined && height === target && Math.abs(speed) + Math.abs(tilt) < 0.02
  if (idle && now - last < 1000 / 30 - 1) {
    frame = requestAnimationFrame(animate)
    return
  }
  const dt = Math.min(0.04, (now - last) / 1000)
  last = now
  time += dt
  height += (target - height) * (1 - Math.exp(-13 * dt))
  if (Math.abs(height - target) < 0.1) height = target
  if (pointer === undefined) {
    speed += (-95 * tilt - 5 * speed) * dt
    tilt = Math.max(-1, Math.min(1, tilt + dt * speed))
  }
  render()
  frame = requestAnimationFrame(animate)
}

function redraw() {
  if (motion.matches || document.hidden) {
    cancelAnimationFrame(frame)
    frame = 0
    tilt = speed = 0
    height = CUP_HEIGHT[teaProps.cupSize]
    render()
  } else if (!frame) {
    last = performance.now()
    frame = requestAnimationFrame(animate)
  }
}

function start(event: PointerEvent) {
  if (motion.matches || !event.isPrimary || event.button !== 0) return
  canvas.value?.setPointerCapture(event.pointerId)
  pointer = event.pointerId
  lastX = event.clientX
  tilt = event.offsetX < width / 2 ? -0.6 : 0.6
  speed = 0
}
function move(event: PointerEvent) {
  if (pointer !== event.pointerId || motion.matches) return
  tilt = Math.max(-1, Math.min(1, tilt + (event.clientX - lastX) / 65))
  lastX = event.clientX
}
function release(event: PointerEvent) {
  if (pointer === event.pointerId) pointer = undefined
}

watch([teaProps, diyItems, makeStep], () => {
  if (!motion.matches) speed = 6
  redraw()
})
onMounted(() => {
  observer.observe(canvas.value!)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', redraw)
  motion.addEventListener('change', redraw)
  images.slogan.onload = redraw
  resize()
})
onUnmounted(() => {
  cancelAnimationFrame(frame)
  observer.disconnect()
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', redraw)
  motion.removeEventListener('change', redraw)
  images.slogan.onload = null
})

async function toImage() {
  const snapshot = { ...scene(), items: [...diyItems], height: CUP_HEIGHT[teaProps.cupSize] }
  const background = bgColor.value
  await Promise.all(Object.values(images).map((img) => img.decode()))
  return postcard(snapshot, background, images)
}
defineExpose({ toImage })
</script>

<template>
  <canvas
    ref="canvas"
    class="tea-stage"
    role="img"
    :aria-label="BASE_TEA_ITEMS.find((item) => item.type === teaProps.teaType)?.name"
    @pointerdown="start"
    @pointermove="move"
    @lostpointercapture="release"
  />
</template>

<style>
.tea-stage {
  position: absolute;
  width: 100%;
  height: calc(100% - var(--dock));
  transition: transform 0.38s;
  touch-action: none;
  cursor: grab;
}
.tea-stage:active {
  cursor: grabbing;
}
</style>
