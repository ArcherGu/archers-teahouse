import { BASE_TEA, CUP_BOTTOM_OFFSET, CUP_WIDTH, LIQUID_TO_TOP_OFFSET } from '@/config'
import type { DiyItems, TeaType } from '@/types'
import { dot, ingredients, lemon } from './items'

type Context = CanvasRenderingContext2D
const rim = CUP_WIDTH / 2
const foot = rim - CUP_BOTTOM_OFFSET

export interface Scene {
  type: TeaType
  height: number
  items: DiyItems[]
  time: number
  tilt: number
  enjoy: boolean
}

function glass(h: number) {
  const path = new Path2D()
  path.moveTo(-rim, 0)
  path.lineTo(-foot - 1, h - 10)
  path.quadraticCurveTo(-foot, h, -foot + 10, h)
  path.quadraticCurveTo(0, h + 6, foot - 10, h)
  path.quadraticCurveTo(foot, h, foot + 1, h - 10)
  path.lineTo(rim, 0)
  path.closePath()
  return path
}

function straw(ctx: Context, h: number, wide: boolean) {
  ctx.save()
  ctx.lineCap = 'butt'
  ctx.beginPath()
  ctx.moveTo(16, h - 18)
  if (wide) ctx.lineTo(76, -59)
  else {
    ctx.lineTo(70, -30)
    ctx.quadraticCurveTo(73, -50, 93, -46)
    ctx.lineTo(134, -38)
  }
  ctx.lineWidth = wide ? 15 : 9
  ctx.strokeStyle = '#413034'
  ctx.stroke()
  ctx.lineWidth = wide ? 7 : 4
  ctx.strokeStyle = '#78595a'
  ctx.stroke()
  ctx.restore()
}

function reflection(ctx: Context, h: number) {
  const shine = ctx.createLinearGradient(-rim, 0, rim, 0)
  shine.addColorStop(0, '#ffffff6b')
  shine.addColorStop(0.32, '#fff0')
  shine.addColorStop(0.76, '#fff0')
  shine.addColorStop(0.96, '#98511c1c')
  shine.addColorStop(1, '#fff4')
  ctx.fillStyle = shine
  ctx.fillRect(-rim, 0, 2 * rim, h)
  ctx.beginPath()
  ctx.moveTo(-76, 16)
  ctx.lineTo(-76 + CUP_BOTTOM_OFFSET * 0.53, h * 0.58)
  ctx.strokeStyle = '#ffffff9e'
  ctx.lineWidth = 6
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(62, h - 36)
  ctx.lineTo(73, h * 0.34)
  ctx.lineWidth = 3
  ctx.strokeStyle = '#ffffff85'
  ctx.stroke()
  for (let i = 0; i < 14; i++) {
    const x = Math.sin(2.3 * i + 1) * 57
    const y = ((i * 31) % 168) + 48
    const r = 1.4 + (i % 3)
    dot(ctx, x, y + 1, r, '#a065351d')
    dot(ctx, x, y, r, '#ffffff55')
    dot(ctx, x - 0.6, y - 0.8, r * 0.48, '#fff9')
  }
}

// Coordinates are relative to the middle of the rim in both the preview and the postcard.
export function drawTea(ctx: Context, scene: Scene, slogan: HTMLImageElement) {
  const { type, height: h, items, time, tilt, enjoy } = scene
  const base = BASE_TEA[type]
  const cup = glass(h)
  ctx.save()
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.save()
  ctx.translate(0, h + 6)
  ctx.scale(1, 0.12)
  const shadow = ctx.createRadialGradient(0, 0, 30, 0, 0, 90)
  shadow.addColorStop(0, '#452c2240')
  shadow.addColorStop(1, '#38251700')
  ctx.fillStyle = shadow
  ctx.fillRect(-90, -90, 180, 180)
  ctx.restore()

  ctx.fillStyle = '#ffffff55'
  ctx.fill(cup)
  ctx.strokeStyle = '#ffffffad'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.ellipse(0, 0, rim, 6, 0, 0, Math.PI * 2)
  ctx.stroke()
  if (enjoy) straw(ctx, h, items.includes('Pearl') || items.includes('CoconutFruit'))

  ctx.save()
  ctx.clip(cup)
  const wave = new Path2D()
  for (let i = 0; i <= 48; i++) {
    const f = i / 48
    const x = (f * 2 - 1) * rim
    const y = LIQUID_TO_TOP_OFFSET + Math.sin(f * Math.PI * 2 + time * 1.7) * 2.6 + tilt * x * 0.15
    if (!i) wave.moveTo(x, y)
    else wave.lineTo(x, y)
  }
  wave.lineTo(rim, h - 6)
  wave.quadraticCurveTo(0, h, -rim, h - 6)
  wave.closePath()
  const tea = ctx.createLinearGradient(0, 20, 0, h)
  tea.addColorStop(0, base.color)
  tea.addColorStop(1, base.linearColor)
  ctx.save()
  ctx.clip(wave)
  ctx.globalAlpha = base.bubble ? 0.56 : base.leaf ? 0.73 : 0.89
  ctx.fillStyle = tea
  ctx.fill(wave)
  ctx.globalAlpha = 1
  ingredients(ctx, h, time, items, tilt, base)
  ctx.globalAlpha = 0.14
  ctx.fillStyle = tea
  ctx.fill(wave)
  ctx.restore()
  ctx.strokeStyle = '#ffffff80'
  ctx.lineWidth = 3
  ctx.stroke(wave)
  reflection(ctx, h)
  ctx.restore()

  ctx.lineWidth = 4
  ctx.strokeStyle = '#ffffffe0'
  ctx.stroke(cup)
  if (items.includes('Lemon')) lemon(ctx, -rim + 6, 0, 0.3 + 0.04 * tilt)
  if (enjoy && slogan.naturalWidth) ctx.drawImage(slogan, -133, h + 23, 266, 31)
  ctx.restore()
}

export function postcard(
  scene: Scene,
  background: string,
  images: Record<'logo' | 'qr' | 'slogan', HTMLImageElement>,
) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 1800
  const ctx = canvas.getContext('2d')!
  ctx.scale(3, 3)
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 400, 600)
  ctx.drawImage(images.logo, 18, 18, 143, 35)
  ctx.drawImage(images.qr, 310, 510, 80, 80)
  ctx.translate(200, 280 - scene.height / 2)
  drawTea(ctx, scene, images.slogan)
  return canvas.toDataURL()
}
