import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { preview } from 'vite'

const directory = process.env.SCREENSHOTS
if (directory) await mkdir(directory, { recursive: true })
const server = await preview({ preview: { host: 'localhost', port: 0 } })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.setDefaultTimeout(5000)
  const button = (name) => page.getByRole('button', { name, exact: true })
  const click = (name) => button(name).click()
  const selected = async (name) =>
    assert.equal(await button(name).getAttribute('aria-pressed'), 'true')
  const shot = async (name) => {
    if (!directory) return
    await page.waitForTimeout(550)
    await page.screenshot({ path: directory + '/' + name + '.png' })
  }
  await page.goto(server.resolvedUrls.local[0])
  await selected('奶茶')
  await shot('desktop')
  assert.equal((await page.locator('.phone').boundingBox()).width, 440)
  const stage = page.locator('canvas')
  const { x, y, width, height } = await stage.boundingBox()
  await page.mouse.move(x + width / 2 - 40, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width / 2 + 65, y + height / 2)
  await page.waitForFunction(() => {
    const canvas = document.querySelector('canvas')
    const ctx = canvas.getContext('2d')
    const row = Math.round(canvas.height / 2 - 140 * 1.12)
    // At full tilt, the left sample is in tea and the right is above the surface.
    const alpha = (offset) => ctx.getImageData(canvas.width / 2 + offset, row, 1, 1).data[3]
    return alpha(-60) > 200 && alpha(60) < 180
  })
  await page.mouse.up()
  await click('自取')
  await click('自取')
  await selected('自取')
  await click('外送')
  for (const type of ['牛奶', '咖啡', '绿茶', '红茶', '苏打水']) {
    await click(type)
    await selected(type)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  assert.equal((await page.locator('.phone').boundingBox()).width, 390)
  await shot('soda')
  await click('开始定制')
  for (const item of ['椰果', '珍珠', '柠檬', '冰块', 'S']) {
    await click(item)
    await selected(item)
  }
  await shot('diy')
  await click('L')
  await click('享用')
  await click('樱花粉')
  await selected('樱花粉')
  await shot('enjoy')
  await click('分享茶饮')
  const img = page.locator('dialog img')
  await img.waitFor()
  await img.evaluate((el) => el.decode())
  await shot('photo')
  assert.deepEqual(await img.evaluate((el) => [el.naturalWidth, el.naturalHeight]), [1200, 1800])
  const download = page.waitForEvent('download')
  await page.getByText('下载图片').click()
  assert.equal((await download).suggestedFilename(), '不上茶饮.png')
  await page.keyboard.press('Escape')
  await click('返回上一步')
  await selected('L')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  await shot('small')
  for (const item of ['椰果', '珍珠', '柠檬', '冰块']) {
    await selected(item)
    await click(item)
  }
  await click('返回上一步')
  await selected('苏打水')
  await click('奶茶')
  await shot('base')
  await click('开始定制')
  await click('珍珠')
  await click('享用')
  await shot('pearls')
  await page.setViewportSize({ width: 844, height: 390 })
  await shot('landscape')
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
  await page.context().setOffline(true)
  await page.reload()
  await selected('奶茶')
  assert.deepEqual(errors, [])
  console.log('Desktop, mobile, customization, download and offline checks passed')
} finally {
  await browser.close()
  await server.close()
}
