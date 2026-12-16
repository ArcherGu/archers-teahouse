import type { BaseTeaItem, BaseTeaProps, CupSize, DiyItemParams, TeaType } from '@/types'
import IIconParkOutlineMilk from '~icons/icon-park-outline/milk'
import ITablerCup from '~icons/tabler/cup'
import ITablerCoffee from '~icons/tabler/coffee'
import IFileIconsLeaflet from '~icons/file-icons/leaflet'
import IFluentLeafThree24Regular from '~icons/fluent/leaf-three24-regular'
import IIconParkOutlineBubbleChart from '~icons/icon-park-outline/bubble-chart'
import { CoconutFruit, Ice, Lemon, Pearl } from '@/assets/svg'

export const CUP_WIDTH = 180
export const CUP_BOTTOM_OFFSET = 24
export const LIQUID_TO_TOP_OFFSET = 20
export const CUP_HEIGHT: { [key in CupSize]: number } = {
  S: 260,
  M: 320,
  L: 340,
}

export const BASE_TEA: { [key in TeaType]: BaseTeaProps } = {
  milk: { color: '#fffffe', linearColor: '#f4ece0' },
  red: { color: '#e99062', linearColor: '#a33323', leaf: 'red' },
  green: { color: '#cae988', linearColor: '#6da258', leaf: 'green' },
  'milk tea': { color: '#ffdfb7', linearColor: '#e5ad7c' },
  coffee: { color: '#ae724a', linearColor: '#623521' },
  soda: { color: '#ffffb8', linearColor: '#87dbbb', bubble: true },
}

export const BASE_TEA_ITEMS: BaseTeaItem[] = [
  {
    name: '奶茶',
    type: 'milk tea',
    icon: ITablerCup,
  },
  {
    name: '牛奶',
    type: 'milk',
    icon: IIconParkOutlineMilk,
  },

  {
    name: '红茶',
    type: 'red',
    icon: IFileIconsLeaflet,
  },
  {
    name: '绿茶',
    type: 'green',
    icon: IFluentLeafThree24Regular,
  },
  {
    name: '咖啡',
    type: 'coffee',
    icon: ITablerCoffee,
  },
  {
    name: '苏打水',
    type: 'soda',
    icon: IIconParkOutlineBubbleChart,
  },
]

export const DIY_ITEMS: DiyItemParams[] = [
  {
    name: '椰果',
    type: 'CoconutFruit',
    icon: CoconutFruit,
    bgColor: '#84cc16',
  },
  {
    name: '珍珠',
    type: 'Pearl',
    icon: Pearl,
    bgColor: '#f59e0b',
  },
  {
    name: '柠檬',
    type: 'Lemon',
    icon: Lemon,
    bgColor: '#14b8a6',
  },
  {
    name: '冰块',
    type: 'Ice',
    icon: Ice,
    bgColor: '#0ea5e9',
  },
]

export const ENJOY_BG_COLOR = [
  { name: '樱花粉', color: '#fecdd3' },
  { name: '柠檬黄', color: '#fde68a' },
  { name: '薄荷绿', color: '#bbf7d0' },
  { name: '晴空蓝', color: '#a5f3fc' },
  { name: '燕麦白', color: '#edeade' },
  { name: '丁香紫', color: '#e9d5ff' },
  { name: '浅灰', color: '#e4e4e7' },
]
