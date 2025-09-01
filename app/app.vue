<script setup lang="ts">
const route = useRoute()
const layoutName = computed(() => route.path.includes('admin') ? 'admin' : 'shop')
</script>

<template>
  <NuxtLayout :name="layoutName">
    <NuxtPage />
  </NuxtLayout>
</template>
