<script setup>
import { ref } from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const menuItems = [
  { name: "О нас", href: "#about" },
  
  { name: "Наши Работы", href: "/portfolio", external: false   },
  { name: "Прайс", href: "#price" },
  { name: "Контакты", href: "#footer" },
  { name: "Статьи", href: "#blog" },
];
</script>

<template>
  <header class="header">
    <div class="header__container container">
      <NuxtLink to="/" class="header__logo" @click="closeMenu">
        <img
          src="/img/svg/logo.svg"
          class="header__logo-img"
          alt="Логотип"
        />
        <p class="header__logo-text">
          <span class="header__logo-accent">ТСИ</span>ВОЛГА
        </p>
      </NuxtLink>

      <!-- Навигация для десктопа -->
      <nav class="header__nav">
        <ul class="header__nav-list">
          <li
            class="header__nav-item"
            v-for="item in menuItems"
            :key="item.name"
          >
            <NuxtLink :to="item.href" class="header__nav-link">
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Контакты и иконки для десктопной версии -->
      <div class="header__contacts">
        <div class="header__contact-info">
          <a href="tel:+79809224885" class="header__contact-phone">
            +7 (980) 922-48-85
          </a>
          <a href="mailto:ws-lp@mail.ru" class="header__contact-email">
            ws-lp@mail.ru
          </a>
        </div>
        <div class="header__social">
          <SocialIcons />
        </div>
      </div>

      <!-- Бургер меню - справа на мобилке -->
      <button
        class="header__burger"
        :class="{ 'header__burger--active': isMenuOpen }"
        @click="toggleMenu"
        aria-label="Открыть меню"
      >
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
      </button>

      <!-- Мобильное меню -->
      <div
        class="header__mobile-menu"
        :class="{ 'header__mobile-menu--active': isMenuOpen }"
      >
        <nav class="header__mobile-nav">
          <ul class="header__mobile-nav-list">
            <li
              class="header__mobile-nav-item"
              v-for="item in menuItems"
              :key="item.name"
            >
              <NuxtLink
                :to="item.href"
                class="header__mobile-nav-link"
                @click="closeMenu"
              >
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Контакты для мобильной версии -->
        <div class="header__mobile-contacts">
          <div class="header__mobile-contact-info">
            <a
              href="tel:+79809224885"
              class="header__mobile-contact-phone"
              @click="closeMenu"
            >
              +7 (980) 922-48-85
            </a>
            <a
              href="mailto:ws-lp@mail.ru"
              class="header__mobile-contact-email"
              @click="closeMenu"
            >
              ws-lp@mail.ru
            </a>
          </div>
          <div class="header__mobile-social">
            <SocialIcons />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: #fff;
  padding: 20px 0;
  box-shadow: 0 5px 10px 0 rgba(0, 0, 0, 0.3);
  margin-bottom: 20px;
}

.header__container {
  max-width: 1288px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

/* Бургер меню - скрыт на десктопе */
.header__burger {
  display: none;
  flex-direction: column;
  align-items: flex-start;
  cursor: pointer;
  z-index: 100;
  position: relative;
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  padding: 0;
}

.header__burger-line {
  display: block;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #333333;
  transition: all 0.3s ease-in-out;
}

.header__burger-line:nth-child(1) {
  top: 7px;
}

.header__burger-line:nth-child(2) {
  top: 50%;
  transform: translateX(-50%) translateY(-50%);
}

.header__burger-line:nth-child(3) {
  bottom: 7px;
}

.header__burger--active .header__burger-line:nth-child(1) {
  top: 50%;
  transform: translateX(-50%) translateY(-50%) rotate(45deg);
}

.header__burger--active .header__burger-line:nth-child(2) {
  opacity: 0;
}

.header__burger--active .header__burger-line:nth-child(3) {
  top: 50%;
  transform: translateX(-50%) translateY(-50%) rotate(-45deg);
}

/* Логотип */
.header__logo {
  display: flex;
  align-items: center;
  gap: 5px;
 
}

.header__logo-img {
  width: 48px;
  height: 48px;
}

.header__logo-text {
  font-family: "Montserrat-Bold";
  text-align: center;
  font-weight: 600;
  font-size: 36px;
  line-height: 120%;
  color: #000000;
  margin: 0 auto;
}

.header__logo-accent {
  font-family: "Montserrat-Bold";
  background: linear-gradient(90deg, #0029bc 0%, #3980ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Навигация для десктопа */
.header__nav-list {
  display: flex;
  gap: 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.header__nav-link {
  color: #000;
  font-weight: 400;
  font-size: 16px;
  line-height: 22px;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
}
.header__nav-link:focus {
  color: #3980ff;
  border-bottom: 2px solid #3980ff;
}
.header__nav-link:hover {
  color: #3980ff;
  border-bottom: 2px solid #3980ff;
}

.header__nav-link:active {
  color: #0029bc;
  border-bottom: 2px solid #0029bc;
}

/* Контакты для десктопа */
.header__contacts {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header__contact-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.header__contact-phone {
  font-weight: 600;
  font-size: 20px;
  line-height: 120%;
  color: #4386ff;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
}
.header__contact-phone:hover {
  color: #0029bc;
}
.header__contact-phone:focus {
  color: #0029bc;
}
.header__contact-email {
  font-weight: 400;
  font-size: 16px;
  line-height: 120%;
  color: rgba(0, 0, 0, 0.41);
  text-decoration: none;
  transition: all 0.3s ease-in-out;
}
.header__contact-email:hover {
  color: #0029bc;
}
.header__contact-email:focus {
  color: #0029bc;
}
.header__social {
  display: flex;
  gap: 10px;
}

.header__social-link {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 48px;
  height: 48px;
  background: #3980ff;
  border-radius: 5px;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
}

.header__social-link:hover {
  transform: scale(1.05);
  background: #0029bc;
}
.header__social-link:focus {
  transform: scale(1.05);
  background: #0029bc;
}
.header__social-img {
  width: 20px;
  height: auto;
  object-fit: contain;
}

/* Мобильное меню - скрыто на десктопе */
.header__mobile-menu {
  display: none;
}

/* Адаптив */
@media (max-width: 992px) {
  .header {
    height: 70px;
    padding: 10px 0;
  }

  .header__container {
    padding: 0 20px;
  }

  /* Бургер справа на мобилке */
  .header__burger {
    display: flex;
    order: 3; /* Перемещаем бургер в конец контейнера */
  }

  /* Логотип по центру */
  .header__logo {
    order: 2;
    margin: 0 auto;
  }

  /* Скрываем десктопные элементы на мобилке */
  .header__nav,
  .header__contacts {
    display: none;
  }

  /* Мобильное меню */
  .header__mobile-menu {
    display: block;
    position: fixed;
    left: 0;
    top: 70px;
    width: 100%;
    height: calc(100vh - 70px);
    background-color: #fff;
    z-index: 99;
    visibility: hidden;
    opacity: 0;
    transform: translateX(-100%);
    transition: all 0.3s ease-in-out;
    overflow-y: auto;
    padding: 0;
    box-sizing: border-box;
  }

  .header__mobile-menu--active {
    visibility: visible;
    opacity: 1;
    transform: translateX(0);
  }

  .header__mobile-nav-list {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .header__mobile-nav-item {
    border-bottom: 1px solid #e0e0e0;
    border-top: 1px solid #e0e0e0;
    width: 100%;
    height: 67px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease-in-out;
  }

  .header__mobile-nav-item:first-child {
    border-top: 1px solid #e0e0e0;
  }

  .header__mobile-nav-item:last-child {
    border-bottom: 1px solid #e0e0e0;
  }

  .header__mobile-nav-link {
    font-size: 16px;
    color: #000;
    font-weight: 600;
    text-decoration: none;
    display: block;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease-in-out;
  }

  /* Фокус состояния для мобильной навигации */
  .header__mobile-nav-link:focus {
    background: rgba(57, 128, 255, 0.12);
    outline: none;
  }

  .header__mobile-nav-link:hover {
    background: rgba(57, 128, 255, 0.12);
    color: #3980ff;
  }

  .header__mobile-nav-link:active {
    background: rgba(57, 128, 255, 0.2);
    color: #0029bc;
  }

  /* Контакты для мобильной версии */
  .header__mobile-contacts {
    display: flex;
    flex-direction: column;
    gap: 30px;
    padding: 40px 20px;
    border-top: 1px solid #eee;
  }

  .header__mobile-contact-info {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .header__mobile-contact-phone {
    font-weight: 600;
    font-size: 20px;
    line-height: 120%;
    color: #4386ff;
    text-decoration: none;
    text-align: center;
  }

  .header__mobile-contact-email {
    font-weight: 400;
    font-size: 16px;
    line-height: 120%;
    color: rgba(0, 0, 0, 0.41);
    text-decoration: none;
    text-align: center;
  }

  .header__mobile-social {
    display: flex;
    justify-content: center;
    gap: 15px;
  }

  .header__mobile-social-link {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 48px;
    height: 48px;
    background: #3980ff;
    border-radius: 5px;
    text-decoration: none;
    transition: all 0.3s ease-in-out;
  }

  .header__mobile-social-link:hover {
    transform: scale(1.05);
  }

  .header__mobile-social-img {
    width: 20px;
    height: auto;
    object-fit: contain;
  }
}

@media (max-width: 480px) {
  .header__container {
    padding: 0 15px;
  }

  .header__logo-text {
    font-size: 14px;
  }

  .header__mobile-contact-phone {
    font-size: 18px;
  }

  .header__mobile-contact-email {
    font-size: 14px;
  }

  .header__mobile-nav-item {
    height: 60px;
  }
}
</style>    