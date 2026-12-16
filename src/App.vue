<script setup lang="ts">
import { computed, ref } from 'vue'
import Back from '~icons/tabler/arrow-back-up'
import Share from '~icons/fluent/share-android-24-regular'
import Close from '~icons/tabler/x'
import Shop from '~icons/icon-park/shop'
import Sleep from '~icons/icon-park/sleep'
import { Tea, WaySwitch } from './components'
import { bgColor, changeStep, makeStep, teaProps } from './store'
import { BASE_TEA } from './config'
import { BaseStep, DiyStep, EnjoyStep } from './steps'
import logo from '@/assets/logo.png'

const isHimself = ref(false)
const teaRef = ref<InstanceType<typeof Tea>>()
const dialog = ref<HTMLDialogElement>()
const photo = ref('')
const saving = ref(false)
const saveFailed = ref(false)
const color = computed(() => BASE_TEA[teaProps.teaType].color)

async function shareTea() {
  if (!teaRef.value || saving.value) return
  saving.value = true
  saveFailed.value = false
  dialog.value?.showModal()
  try {
    photo.value = await teaRef.value.toImage()
  } catch {
    saveFailed.value = true
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <main :style="{ '--tea': color, '--paper': bgColor }">
    <div class="phone" :class="{ base: makeStep === 'BASE' }">
      <header>
        <img :src="logo" alt="不上茶屋" />
        <div class="tagline">假装这里有一家奶茶店 🤣</div>
        <div class="note" aria-live="polite">
          <Sleep v-if="isHimself" />
          <Shop v-else />
          <span>{{ isHimself ? '请在梦中享受您的茶饮' : '这是一杯永远无法送达的茶饮' }}</span>
        </div>
        <WaySwitch v-model:value="isHimself" />
      </header>

      <div class="workspace">
        <Tea ref="teaRef" />
        <Transition name="slide">
          <button
            v-if="makeStep !== 'BASE'"
            class="top-btn"
            aria-label="返回上一步"
            @click="changeStep(makeStep === 'DIY' ? 'BASE' : 'DIY')"
          >
            <Back />
          </button>
        </Transition>
        <Transition name="slide">
          <button
            v-if="makeStep === 'ENJOY'"
            class="top-btn right"
            aria-label="分享茶饮"
            @click="shareTea"
          >
            <Share />
          </button>
        </Transition>
        <BaseStep />
        <DiyStep />
        <EnjoyStep />

        <footer>
          Made with ❤️ by
          <a target="_blank" rel="noopener" href="https://archergu.me/">Archer Gu</a>
        </footer>
      </div>

      <dialog ref="dialog" aria-label="保存茶饮" @click.self="dialog?.close()" @close="photo = ''">
        <div class="photo-card">
          <button aria-label="关闭" @click="dialog?.close()"><Close /></button>
          <img v-if="photo" :src="photo" alt="不上茶屋特供" />
          <p v-else role="status">
            {{ saveFailed ? '图片生成失败，请关闭后重试' : '正在制作分享图…' }}
          </p>
          <div v-if="photo" class="save">
            <span>长按图片保存</span>
            <a :href="photo" download="不上茶饮.png">下载图片</a>
          </div>
        </div>
      </dialog>
    </div>
  </main>
</template>
