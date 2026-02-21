<template>
  <footer class="footer">
    <div class="container footer__container">
      <div class="footer__col">
        <h4 class="footer__col-title">Каталог</h4>
        <ul class="footer__col-list">
          <li><a href="#" class="footer__link">Все бренды</a></li>
          <li><a href="#" class="footer__link">Nike</a></li>
          <li><a href="#" class="footer__link">Adidas</a></li>
          <li><a href="#" class="footer__link">Puma</a></li>
          <li><a href="#" class="footer__link">New Balance</a></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4 class="footer__col-title">Помощь</h4>
        <ul class="footer__col-list">
          <li><a href="#" class="footer__link">Доставка</a></li>
          <li><a href="#" class="footer__link">Заказ и оплата</a></li>
          <li><a href="#" class="footer__link">Обмен и Возврат</a></li>
          <li><a href="#" class="footer__link">F. A. Q.</a></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4 class="footer__col-title">Информация</h4>
        <ul class="footer__col-list">
          <li><a href="#" class="footer__link">Преимущества</a></li>
          <li><a href="#" class="footer__link">Гарантия и безопасность</a></li>
          <li><a href="#" class="footer__link">Индивидуальный заказ</a></li>
          <li><a href="#" class="footer__link">Акции</a></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4 class="footer__col-title">Компания</h4>
        <ul class="footer__col-list">
          <li><a href="#" class="footer__link">О нас</a></li>
          <li><a href="#" class="footer__link">Блог</a></li>
          <li><a href="#" class="footer__link">Отзывы</a></li>
          <li><a href="#" class="footer__link">Контакты</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background-color: $color-footer-bg;
  color: $color-white;

  &__container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $spacing-xl;
    padding-top: $spacing-2xl;
    padding-bottom: $spacing-2xl;

    @media (max-width: $bp-tablet) {
      grid-template-columns: 1fr;
      gap: $spacing-xl;
    }
  }

  &__col-title {
    font-size: $font-size-sm;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.4);
    letter-spacing: 0.1em;
    margin-bottom: $spacing-md;
  }

  &__col-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
  }

  &__link {
    font-size: $font-size-sm;
    color: rgba(255, 255, 255, 0.75);
    transition: color 0.15s;

    &:hover {
      color: $color-white;
    }
  }
}
</style>
