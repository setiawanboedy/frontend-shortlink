import type { Shorter } from '@/domain/entities/Shorter'
import { ref } from 'vue'

export class ShortState {
  readonly shorts = ref<Shorter[]>([])
  readonly short = ref<Shorter>()
  readonly isLoadingShorts = ref(false)
  readonly isLoadingShort = ref(false)
  readonly isCreating = ref(false)

  readonly shortError = ref<string | null>(null)
  readonly createError = ref<string | null>(null)

  reset(): void {
    this.shorts.value = []
  }
}
