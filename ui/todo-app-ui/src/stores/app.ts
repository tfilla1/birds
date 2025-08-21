import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
    const pendingStateChanges = ref(0)
    const loading = computed(() => pendingStateChanges.value > 0)

    return { loading }
})
