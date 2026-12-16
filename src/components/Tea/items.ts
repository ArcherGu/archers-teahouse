import type { DiyItems, LeafType } from '@/types'

type Context = CanvasRenderingContext2D
const tau = 2 * Math.PI

export function dot(ctx: Context, x: number, y: number, r: number, color: string) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, tau)
  ctx.fillStyle = color
  ctx.fill()
}

export function lemon(ctx: Context, x: number, y: number, angle: number, half = false) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  if (half) {
    ctx.beginPath()
    ctx.rect(-46, 0, 92, 46)
    ctx.clip()
  }
  dot(ctx, 0, 0, 43, '#efac17')
  dot(ctx, 0, -1, 42, '#ffdc28')
  dot(ctx, 0, -1, 37, '#fffbe0')
  for (let i = 0; i < 8; i++) {
    ctx.rotate(tau / 8)
    ctx.beginPath()
    ctx.moveTo(4, 2)
    ctx.arc(0, 0, 33, 0.065, tau / 8 - 0.065)
    ctx.closePath()
    ctx.lineJoin = 'round'
    ctx.lineWidth = 2
    ctx.strokeStyle = ctx.fillStyle = i % 2 ? '#ffdf32' : '#ffe653'
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(0, 0, 29, 0.18, 0.46)
    ctx.strokeStyle = '#fff6b8'
    ctx.stroke()
    dot(ctx, 17, 8, 1.4, '#fff8c5')
  }
  ctx.restore()
}

function ice(ctx: Context, x: number, y: number, angle: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  const frost = ctx.createLinearGradient(-25, -25, 25, 25)
  frost.addColorStop(0, '#ffffffed')
  frost.addColorStop(0.6, '#d6f3ff5e')
  frost.addColorStop(1, '#effaffc7')
  ctx.beginPath()
  ctx.roundRect(-25, -25, 50, 50, 9)
  ctx.fillStyle = frost
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = '#ffffffbf'
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(-19, -5)
  ctx.lineTo(-19, -12)
  ctx.quadraticCurveTo(-19, -19, -12, -19)
  ctx.lineTo(2, -19)
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(21, -17)
  ctx.lineTo(12, 10)
  ctx.lineTo(-12, 20)
  ctx.lineTo(18, 18)
  ctx.fillStyle = '#fff7'
  ctx.fill()
  dot(ctx, -7, 9, 3, '#ffffffaa')
  dot(ctx, -10, 2, 1.7, '#ffffffaa')
  ctx.restore()
}

function leaf(ctx: Context, type: LeafType, t: number) {
  const green = type === 'green'
  ctx.save()
  ctx.translate(green ? -25 : 26, 77 + 5 * Math.sin(t))
  ctx.rotate((green ? 0.76 : -0.69) + 0.1 * Math.cos(t))
  for (const side of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(-38, 0)
    ctx.quadraticCurveTo(0, 39 * side, 38, 0)
    ctx.fillStyle = green
      ? side === 1
        ? '#258360'
        : '#51ae67'
      : side === 1
        ? '#873632'
        : '#bf5341'
    ctx.fill()
  }
  ctx.beginPath()
  ctx.moveTo(-37, 0)
  ctx.lineTo(29, 0)
  for (let i = -20; i < 18; i += 12) {
    ctx.moveTo(i, 0)
    ctx.lineTo(i + 10, -10)
  }
  ctx.lineWidth = 1.5
  ctx.strokeStyle = '#fff6'
  ctx.stroke()
  ctx.restore()
}

function pearl(ctx: Context) {
  const shine = ctx.createRadialGradient(-3, -4, 1, 0, 0, 9)
  shine.addColorStop(0, '#885448')
  shine.addColorStop(0.6, '#482627')
  shine.addColorStop(1, '#2a161a')
  ctx.beginPath()
  ctx.arc(0, 0, 8.6, 0, tau)
  ctx.fillStyle = shine
  ctx.fill()
  dot(ctx, -3, -4, 2, '#fff9')
  dot(ctx, 1, -5, 1, '#fff8')
}

function coconut(ctx: Context) {
  ctx.beginPath()
  ctx.roundRect(-9, -5, 18, 10, 2)
  ctx.fillStyle = '#fffde1da'
  ctx.fill()
  ctx.fillStyle = '#ffffffbe'
  ctx.fillRect(-8, -4, 16, 3)
}

// Staggered rows keep toppings settled and in place when switching sizes or saving.
function toppings(ctx: Context, h: number, t: number, items: DiyItems[], tilt: number) {
  const pearls = items.includes('Pearl')
  const jelly = items.includes('CoconutFruit')
  if (!pearls && !jelly) return
  const rows = pearls && jelly ? 6 : pearls ? 3 : 4
  for (let row = rows - 1; row >= 0; row--) {
    for (let col = 0; col < 6; col++) {
      const phase = row * 4.8 + col * 2.3
      const isPearl = pearls && (!jelly || (row + col) % 2 === 0)
      ctx.save()
      ctx.translate(
        (col - 2.5) * 19 + (row % 2 ? 4 : -4) + 2 * Math.sin(phase) + tilt * 2,
        h - 14 - row * 16 + 2 * Math.cos(phase) + 1.5 * Math.sin(t + phase),
      )
      if (isPearl) pearl(ctx)
      else {
        ctx.rotate(Math.sin(phase) * 0.65)
        coconut(ctx)
      }
      ctx.restore()
    }
  }
}

export function ingredients(
  ctx: Context,
  h: number,
  t: number,
  items: DiyItems[],
  tilt: number,
  base: { leaf?: LeafType; bubble?: boolean },
) {
  const bob = Math.sin(t * 1.45) * 3
  if (base.leaf) leaf(ctx, base.leaf, t)
  if (items.includes('Ice')) {
    ice(ctx, -34 + tilt * 6, 53 + bob - tilt * 6, -0.2 + tilt * 0.2)
    ice(ctx, 31 + tilt * 6, 69 - bob + tilt * 6, 0.31 + bob / 30)
    ice(ctx, -4, 112 + bob, -0.45 - tilt * 0.1)
  }
  if (items.includes('Lemon')) {
    lemon(ctx, -18 + tilt * 4, h * 0.5 + bob, 0.8 + bob * 0.03, true)
    lemon(ctx, 29, h - 72 + bob, 3.8 + tilt * 0.15, true)
  }
  toppings(ctx, h, t, items, tilt)
  if (base.bubble) {
    for (let i = 0; i < 28; i++) {
      const progress = (t / (2 + (i % 5)) + i * 0.618) % 1
      const x = 55 * Math.sin(i * 4) + Math.cos(i + t * 2) * 4
      const y = h - 5 - progress * (h - 24)
      const r = 1 + (i % 4) * progress
      dot(ctx, x, y, r, '#fff5')
      ctx.lineWidth = 1
      ctx.strokeStyle = '#fffd'
      ctx.stroke()
      dot(ctx, x - r * 0.36, y - r * 0.36, r * 0.3, 'white')
    }
  }
}
