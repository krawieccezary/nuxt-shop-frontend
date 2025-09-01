<script setup lang="ts">
import { useProducts } from '@/composables/use-products';

const { getAllProducts } = useProducts()
const { data: products } = getAllProducts()
</script>

<template>
  <div>
    <h1>Admin Page</h1>
    <div v-if="products == undefined">
      No data
    </div>
    <div v-else>
      <div v-for="product in products" key="product.id">
        <NuxtLink :to="`/products/${product.id}`">{{ product.name }}</NuxtLink>
      </div>
    </div>
  </div>
</template>