<template>
  <header class="header">
    <div class="container header__container">
      <NuxtLink to="/" class="header__logo" aria-label="На главную">
        <span class="header__logo-square" />
      </NuxtLink>

      <nav class="header__nav">
        <ul class="header__nav-list">
          <li><a href="#" class="header__nav-link">Мужчинам</a></li>
          <li><a href="#" class="header__nav-link">Женщинам</a></li>
          <li><a href="#" class="header__nav-link">Каталог</a></li>
          <li><a href="#" class="header__nav-link">Доставка</a></li>
          <li><a href="#" class="header__nav-link">Блог</a></li>
          <li><a href="#" class="header__nav-link">О нас</a></li>
        </ul>
      </nav>

      <button class="header__burger" aria-label="Меню" type="button">
        <span class="header__burger-line" />
        <span class="header__burger-line" />
        <span class="header__burger-line" />
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  background-color: $color-white;
  border-bottom: 1px solid $color-border;
  position: sticky;
  top: 0;
  z-index: 100;

  &__container {
    display: flex;
    align-items: center;
    height: 64px;
    gap: $spacing-lg;
  }

  &__logo {
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }

  &__logo-square {
    display: block;
    width: 28px;
    height: 28px;
    background-color: $color-red;
  }

  &__nav {
    flex: 1;
    display: flex;
    justify-content: center;

    @media (max-width: $bp-tablet) {
      display: none;
    }

    &-list {
      display: flex;
      gap: 0;
    }

    &-link {
      display: block;
      padding: $spacing-xs $spacing-md;
      font-size: $font-size-sm;
      color: $color-text;
      transition: color 0.15s;
      white-space: nowrap;

      &:hover {
        color: $color-red;
      }
    }
  }

  &__burger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    padding: $spacing-sm;
    margin-left: auto;

    @media (max-width: $bp-tablet) {
      display: flex;
    }

    &-line {
      display: block;
      width: 22px;
      height: 2px;
      background-color: $color-text;
    }
  }
}
</style>
