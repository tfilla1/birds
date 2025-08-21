<template>
  <div>
    <div>
      <label :for="title">{{ title }}</label>
    </div>
    <div>
      <input v-model="modelValue" class="input" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const modelValue = defineModel('modelValue')
const props = defineProps<{
  title: string
}>()
</script>

<style scoped>
.input {
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  border: 1px solid #ccc;
}
</style>
