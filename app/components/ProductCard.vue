<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()

const halfPrice = computed(() => Math.ceil(props.product.price / 2))

const formatPrice = (price: number) =>
  new Intl.NumberFormat('ru-RU').format(Math.round(price))
</script>

<template>
  <a href="#" class="product-card">
    <div class="product-card__image-wrap">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-card__image"
        loading="lazy"
      >
      <button
        class="product-card__favorite"
        aria-label="Добавить в избранное"
        type="button"
        @click.prevent
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <div class="product-card__info">
      <div class="product-card__price-row">
        <span class="product-card__price">{{ formatPrice(product.price) }} ₽</span>
        <span class="product-card__badge">{{ formatPrice(halfPrice) }} ₽ × 2</span>
      </div>
      <p class="product-card__name">{{ product.name }}</p>
    </div>
  </a>
</template>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;

  &:hover .product-card__image {
    transform: scale(1.03);
  }

  &__image-wrap {
    position: relative;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: $color-white;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  &__favorite {
    position: absolute;
    top: $spacing-sm;
    right: $spacing-sm;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-text-muted;
    background: transparent;
    cursor: pointer;
    transition: color 0.15s;

    &:hover {
      color: $color-red;
    }
  }

  &__info {
    padding: $spacing-sm 0 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__price-row {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    flex-wrap: wrap;
  }

  &__price {
    font-size: $font-size-base;
    font-weight: 600;
    color: $color-text;
    white-space: nowrap;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 6px;
    background-color: $color-red;
    color: $color-white;
    font-size: $font-size-xs;
    font-weight: 500;
    border-radius: $radius-badge;
    white-space: nowrap;
  }

  &__name {
    font-size: $font-size-sm;
    color: $color-text-light;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
</style>