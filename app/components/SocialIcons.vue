        <script setup>
const socialLinks = [
  {
    name: 'MAX',
    url: 'https://max.ru/u/f9LHodD0cOJCruYi35MzVtdQW5fZIoCJW54VmhyMdzPbROHcovRWTCCMDVg',
    icon: '/img/svg/max.svg',
    ariaLabel: 'MAX'
  },
  {
    name: 'Telegram',
    url: 'https://t.me/Dmitrii114114',
    icon: '/img/svg/telegram.svg',
    ariaLabel: 'Telegram'
  }
];
</script>

<template>
  <div class="social-icons">
    <a
      v-for="social in socialLinks"
      :key="social.name"
      :href="social.url"
      class="social-icons__link"
      :aria-label="social.ariaLabel"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        :src="social.icon"
        class="social-icons__img"
        :alt="social.name"
        loading="lazy"
      />
    </a>
  </div>
</template>

<style scoped>
.social-icons {
  display: flex;
  gap: 10px;
}

.social-icons__link {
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

.social-icons__link:hover {
  transform: scale(1.05);
  background: #2a6ad8;
}
.social-icons__link:focus {
  transform: scale(1.05);
  background: #2a6ad8;
}
.social-icons__img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}
</style>