<script setup>


// Состояние для управления попапом
const showPopup = ref(false);
const popupType = ref("landing");

const openPopup = () => {
  popupType.value = "landing";
  showPopup.value = true;
};

const closePopup = () => {
  showPopup.value = false;
};

const dev = [
  {
    img: "/img/dev-img1.png",
    title: "Сбор требований",
    descr:
      "Детальное изучение требований, ресурсов и исходной информации по проекту и формирование технического задания на разработку ПО.",
  },
  {
    img: "/img/dev-img2.png",
    title: "UI/UX Дизайн",
    descr:
      "Разработка современного функционального и удобного дизайна с применением новейших инструментов.",
  },
  {
    img: "/img/dev-img3.png",
    title: "Прототип (MVP)",
    descr:
      "В результате проектирования формируется прототип и отправляется для разработки продукта",
  },
  {
    img: "/img/dev-img4.png",
    title: "Разработка",
    descr:
      "Процесс разработки системы интеллектуального учета, мобильного приложения или веб-сайта в режиме максимальной прозрачности.",
  },
  {
    img: "/img/dev-img5.png",
    title: "Тестирование",
    descr:
      "В ходе тестовых запусков обеспечиваем полную отказоустойчивость продукта.",
  },
  {
    img: "/img/dev-img6.png",
    title: "Развертывание",
    descr: "Запуск готового продукта в работу (ИСУ, сайта, приложения).",
  },
  {
    img: "/img/dev-img7.png",
    title: "Поддержка и обслуживание",
    descr:
      "Обеспечиваем полную техническую поддержку и сопровождение по всем вопросам, возникающим после развертывания.",
  },
];
</script>

<template>
  <section class="development">
    <h2 class="development__title">Этапы разработки</h2>
    <div class="development__content">
      <article class="dev-card" v-for="(item, index) in dev" :key="index">
        <img :src="item.img" :alt="item.title" class="dev-card__img" />
        <div class="dev-card__title">
          <span class="dev-card__span">{{ index + 1 }}</span>
          <h3 class="dev-card__subtitle">{{ item.title }}</h3>
        </div>
        <p class="dev-card__descr">{{ item.descr }}</p>
      </article>

      <!-- Кнопка открывает попап -->
      <button class="development__btn " @click="openPopup">
        Оставить заявку
      </button>
    </div>
  </section>

  <!-- Используем компонент Popup -->
  <Popup v-if="showPopup" :type="popupType" @close="closePopup" />
</template>

<style scoped>
.development {
  border-radius: 20px;
  padding: 60px 200px;
  width: 1733px;
  min-height: 913px;
  background-color: #3980ff;
  margin: 0 auto;
 
}

.development__title {
  font-weight: 600;
  font-size: 55px;
  line-height: 103%;
  color: #fff;
  text-align: center;
  margin-bottom: 88px;
}

.development__content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.dev-card__img {
  width: 300px;
  height: 129px;
  object-fit: contain;
  margin-bottom: 25px;
  border-radius: 15px;
  background: rgba(254, 244, 255, 0.07);
}

.dev-card__title {
  display: flex;
  align-items: center;
  color: #fff;
  gap: 15px;
  font-weight: 600;
  font-size: 18px;
  line-height: 133%;
  color: #fff;
  margin-bottom: 20px;
}

.dev-card__span {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #0c4ab3;
}

.dev-card__descr {
  font-weight: 400;
  font-size: 15px;
  line-height: 151%;
  color: #fff;
}

.development__btn {
  height: 129px;
  background-color: #eb5757;
  border: none;
  color: #fff;
  border-radius: 15px;
  font-weight: 600;
  font-size: 17px;
  line-height: 149%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ;
}
.development__btn:after {
  margin-left: -30px;
  content: " ";
  width: 30px;
  height: 300px;
  background: #fff;
  -webkit-animation-delay: 50ms;
  animation-delay: 50ms;
  position: absolute;
  left: -40px;
  top: -100px;
  animation-timing-function: ease-in-out;
  transition: all .1s;
  -webkit-animation-name: slideme;
  animation-name: slideme;
  -webkit-animation-duration: 3.5s;
  animation-duration: 3.5s;
  -webkit-animation-iteration-count: infinite;
  animation-iteration-count: infinite;
  transform: rotate(45deg);

}



@-webkit-keyframes slideme {
  0% {
    left: -30px;
    margin-left: 0
  }

  30% {
    left: 110%;
    margin-left: 80px
  }

  100% {
    left: 110%;
    margin-left: 80px
  }
}

@keyframes slideme {
  0% {
    left: -30px;
    margin-left: 0
  }

  30% {
    left: 110%;
    margin-left: 80px
  }

  100% {
    left: 110%;
    margin-left: 80px
  }
}
.development__btn:hover {
  background-color: #d32f2f;
  transform: translateY(-2px);
}

/* Адаптивность */
@media (max-width: 1732px) {
  .development {
    width: 100%;
    padding: 60px 100px;
  }
}

@media (max-width:  1450px){
    .development {
    width: 100%;
    
    padding: 60px ;
  }

  .development__content {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 992px) {
  .development {
    padding: 40px 50px;
    height: auto;
  }

  .development__content {
    grid-template-columns: repeat(2, 1fr);
  }
  .development__btn {
  width: 300px;
  height: 129px;
}
}

@media (max-width: 768px) {
  .development {
    padding: 30px 20px;
  }

  .development__content {
    grid-template-columns: 1fr;
   
  }

  .development__title {
    font-size: 36px;
  }
  .dev-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}

@media (max-width: 350px) {
    .dev-card__img {
  width: 250px;
  height: 100px;
  object-fit: cover;

}
   .development__btn {
  width: 250px;
  height: 100px;
}
}
</style>