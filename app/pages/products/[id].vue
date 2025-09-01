<script setup lang="ts">
import { useProducts } from '../composables/useProducts'

const route = useRoute()
const { getProductById } = useProducts()
const { data: product } = await getProductById(route.params.id)
</script>

<template>
  <div v-if="product">
    <h1>{{ product.name }}</h1>
    <h2>{{ product.description }}</h2>
  </div>
  <div v-else>no product</div>
</template>