import { inject, type InjectionKey, type Ref } from 'vue'

export type ThemeId = 'yiwang' | 'gongye' | 'kongzhi'

export const STRESS_MODE_KEY: InjectionKey<Ref<boolean>> = Symbol('stressMode')

export function useStressMode() {
  const stressMode = inject(STRESS_MODE_KEY)
  return stressMode
}
