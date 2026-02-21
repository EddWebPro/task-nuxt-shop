<script setup lang="ts">
useHead({
  title: 'Главная',
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="container hero__container">
        <h1 class="hero__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
        <NuxtLink to="/catalog" class="hero__btn">
          В каталог
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: flex-end;
  background-color: $color-white;

  &__container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: $spacing-lg;
    padding-bottom: $spacing-3xl;

    @media (max-width: $bp-tablet) {
      padding-bottom: $spacing-2xl;
    }
  }

  &__title {
    font-size: clamp(36px, 6vw, 72px);
    font-weight: 800;
    color: $color-text;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  &__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px $spacing-lg;
    background-color: $color-red;
    color: $color-white;
    font-size: $font-size-sm;
    font-weight: 500;
    border-radius: $radius-btn;
    transition: opacity 0.15s;

    &:hover {
      opacity: 0.85;
    }
  }
}
</style>
