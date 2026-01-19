<template>
  <div class="layout">
    <Header />
    <main class="main">
      <slot />
    </main>
    <!-- Можно добавить Footer компонент здесь -->
  </div>
</template>

<style >

.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
/* 
.main {
  max-width: 1770px;
  margin: 0 auto;
} */
</style>