<script setup lang="ts">
import type { ProductsResponse } from '~/types'

useHead({ title: 'Каталог' })

const API_BASE = 'https://test-task-api.tapir.ws'

const { data: initialData } = await useFetch<ProductsResponse>(`${API_BASE}/products`, {
  params: { page: 1 },
})

const { products, hasNextPage, isLoading, hasError, setInitialData, loadMore, retry } = useProducts()

if (initialData.value) {
  setInitialData(initialData.value)
}
</script>

<template>
  <div class="catalog-page">
    <div class="container">
      <h1 class="catalog-page__title">КАТАЛОГ</h1>

      <div class="catalog-page__grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

      <div v-if="isLoading" class="catalog-page__status">
        <span class="catalog-page__loading">Загрузка...</span>
      </div>

      <div v-else-if="hasError" class="catalog-page__status">
        <p class="catalog-page__error-text">Произошла ошибка, попробуйте позже</p>
        <button class="catalog-page__retry-btn" type="button" @click="retry">
          Повторить
        </button>
      </div>

      <div v-else-if="hasNextPage" class="catalog-page__status">
        <button class="catalog-page__load-more" type="button" @click="loadMore">
          Показать ещё
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.catalog-page {
  padding: $spacing-2xl 0 $spacing-3xl;
  background-color: $color-white;
  min-height: calc(100vh - 64px);

  &__title {
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 800;
    color: $color-text;
    text-align: center;
    letter-spacing: -0.01em;
    margin-bottom: $spacing-xl;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $spacing-lg $spacing-md;

    @media (max-width: $bp-tablet) {
      grid-template-columns: repeat(2, 1fr);
      gap: $spacing-md $spacing-sm;
    }
  }

  &__status {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-md;
    margin-top: $spacing-2xl;
  }

  &__loading {
    font-size: $font-size-sm;
    color: $color-text-muted;
  }

  &__error-text {
    font-size: $font-size-sm;
    color: $color-text;
    text-align: center;
  }

  &__retry-btn,
  &__load-more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px $spacing-xl;
    border: 1px solid $color-text;
    background-color: $color-white;
    color: $color-text;
    font-size: $font-size-sm;
    font-weight: 500;
    border-radius: $radius-btn;
    cursor: pointer;
    transition: background-color 0.15s, color 0.15s;

    &:hover {
      background-color: $color-text;
      color: $color-white;
    }
  }
}
</style>