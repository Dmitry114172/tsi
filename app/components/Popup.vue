<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'landing',
    validator: (value) => ['landing', 'consultation'].includes(value)
  }
})

const emit = defineEmits(['close'])

const formData = ref({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const isLoading = ref(false)
const error = ref("")
const success = ref(false)

// Вычисляемые свойства для разных типов форм
const popupConfig = computed(() => {
  const configs = {
    landing: {
      title: 'Заказать лендинг',
      subtitle: 'Оставьте заявку и мы свяжемся с вами для обсуждения деталей',
      submitText: 'Отправить заявку',
      showEmail: true,
      showMessage: true,
      emailRequired: false
    },
    consultation: {
      title: 'Онлайн-консультация',
      subtitle: 'Запишитесь на бесплатную консультацию по вашему проекту',
      submitText: 'Записаться на консультацию',
      showEmail: false,
      showMessage: false,
      emailRequired: false
    }
  }
  return configs[props.type] || configs.landing
})

const closePopup = () => {
  emit('close')
}

// Функция для вычисления ширины скроллбара
const getScrollbarWidth = () => {
  if (process.client) {
    return window.innerWidth - document.documentElement.clientWidth
  }
  return 0
}

// Блокировка скролла без прыжка
const lockScroll = () => {
  if (process.client) {
    const scrollbarWidth = getScrollbarWidth()
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`
    
    // Также добавляем padding для фиксированных элементов если они есть
    const fixedElements = document.querySelectorAll('.header')
    fixedElements.forEach(el => {
      el.style.paddingRight = `${scrollbarWidth}px`
    })
  }
}

const unlockScroll = () => {
  if (process.client) {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    
    // Убираем padding с фиксированных элементов
    const fixedElements = document.querySelectorAll('.header')
    fixedElements.forEach(el => {
      el.style.paddingRight = ''
    })
  }
}

// Закрытие по ESC
const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    closePopup()
  }
}

// Обработчик клика по оверлею
const handleOverlayClick = (event) => {
  if (event.target === event.currentTarget) {
    closePopup()
  }
}

// Валидация email
const validateEmail = (email) => {
  if (!email) return true // Пустой email допустим
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Валидация телефона (базовая проверка)
const validatePhone = (phone) => {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10
}

// Форматирование телефона
const formatPhone = (phone) => {
  let digits = phone.replace(/\D/g, '')
  
  if (digits.startsWith('7') || digits.startsWith('8')) {
    digits = digits.substring(1)
  }
  
  digits = digits.substring(0, 10)
  
  let result = '+7'
  if (digits.length > 0) result += ' (' + digits.substring(0, 3)
  if (digits.length > 3) result += ') ' + digits.substring(3, 6)
  if (digits.length > 6) result += '-' + digits.substring(6, 8)
  if (digits.length > 8) result += '-' + digits.substring(8, 10)
  
  return result
}

// Обработчик ввода телефона
const onPhoneInput = (e) => {
  const input = e.target.value
  const formatted = formatPhone(input)
  formData.value.phone = formatted
}

// ОСНОВНАЯ ФУНКЦИЯ ОТПРАВКИ В STRAPI 5
const handleSubmit = async (e) => {
  e.preventDefault()
  
  // Сбрасываем состояния
  error.value = ""
  success.value = false
  
  // Валидация обязательных полей
  if (!formData.value.name.trim()) {
    error.value = 'Пожалуйста, введите имя'
    return
  }

  if (!formData.value.phone.trim()) {
    error.value = 'Пожалуйста, введите телефон'
    return
  }

  // Валидация формата телефона
  if (!validatePhone(formData.value.phone)) {
    error.value = 'Пожалуйста, введите корректный номер телефона (минимум 10 цифр)'
    return
  }

  // Валидация email если поле показано и заполнено
  if (popupConfig.value.showEmail && formData.value.email.trim()) {
    if (!validateEmail(formData.value.email)) {
      error.value = 'Пожалуйста, введите корректный email'
      return
    }
  }

  isLoading.value = true
  
  try {
    console.log('📤 Отправка формы в Strapi 5...')
    
    // Очищаем телефон (только цифры)
    const phoneDigits = formData.value.phone.replace(/\D/g, '')
    
    // Формат данных для Strapi 5 - ОБЯЗАТЕЛЬНО { data: { ... } }
    const payload = {
      data: {
        name: formData.value.name.trim(),
        phone: phoneDigits,
        email: formData.value.email.trim() || null, // null для пустых значений
        message: formData.value.message.trim() || null,
        type: props.type
      }
    }
    
    console.log('📦 Payload для Strapi 5:', payload)
    
    // Отправляем данные на Strapi 5 API
    const response = await fetch('http://localhost:1337/api/forms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
      credentials: 'omit' // Для CORS
    })
    
    console.log('📥 Статус ответа от Strapi:', response.status, response.statusText)
    
    // Проверяем статус ответа
    if (!response.ok) {
      let errorMessage = 'Ошибка сервера'
      let errorData = null
      
      try {
        errorData = await response.json()
        console.log('❌ Данные ошибки:', errorData)
      } catch (parseError) {
        console.log('❌ Не удалось распарсить ошибку:', parseError)
      }
      
      switch (response.status) {
        case 400:
          errorMessage = errorData?.error?.message || errorData?.message || 'Ошибка в данных формы'
          break
        case 401:
          errorMessage = 'Ошибка авторизации'
          break
        case 403:
          errorMessage = 'Доступ запрещен. Проверьте права доступа в Strapi Admin.'
          break
        case 404:
          errorMessage = 'API форм не найден. Проверьте настройки Strapi.'
          break
        case 405:
          errorMessage = 'Метод не разрешен'
          break
        case 500:
          errorMessage = 'Внутренняя ошибка сервера Strapi'
          break
      }
      
      throw new Error(errorMessage)
    }
    
    const data = await response.json()
    console.log('✅ Ответ от Strapi 5:', data)
    
    // Успешный ответ в Strapi 5 имеет структуру { data: { id, attributes: {...} } }
    if (data.data) {
      success.value = true
      
      // Автоматически закрываем через 2 секунды
      setTimeout(() => {
        formData.value = { name: '', phone: '', email: '', message: '' }
        closePopup()
      }, 2000)
      
    } else {
      // Если нет data в ответе
      error.value = 'Ошибка при обработке заявки'
    }
    
  } catch (err) {
    console.error('🔥 Ошибка отправки формы:', err)
    
    // Детальная обработка ошибок
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      error.value = 'Ошибка сети. Проверьте: 1) Запущен ли Strapi? 2) Адрес localhost:1337? 3) CORS настройки?'
    } else if (err.message.includes('CORS')) {
      error.value = 'Ошибка CORS. Проверьте настройки Strapi config/middlewares.js'
    } else if (err.message.includes('API форм не найден')) {
      error.value = 'API форм не настроен в Strapi. Проверьте консоль Strapi.'
    } else if (err.message.includes('валидации') || err.message.includes('данных формы')) {
      error.value = 'Ошибка в данных формы. Проверьте заполнение полей.'
    } else {
      error.value = err.message || 'Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.'
    }
    
  } finally {
    isLoading.value = false
  }
}

// Обработчики жизненного цикла
onMounted(() => {
  lockScroll()
  if (process.client) {
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  unlockScroll()
  if (process.client) {
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div class="popup-overlay" @click="handleOverlayClick">
    <div class="popup" @click.stop>
      <button class="popup__close" @click="closePopup" aria-label="Закрыть">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      
      <div class="popup__content">
        <h2 class="popup__title">{{ popupConfig.title }}</h2>
        <p class="popup__subtitle">{{ popupConfig.subtitle }}</p>
        
        <form class="popup__form" @submit="handleSubmit">
          <!-- Сообщение об успехе -->
          <div v-if="success" class="popup__success">
            ✅ {{ type === 'landing' ? 'Заявка отправлена!' : 'Запись оформлена!' }}<br>
            Мы свяжемся с вами в ближайшее время.
          </div>
          
          <!-- Поля формы (скрываются при успехе) -->
          <div v-if="!success">
            <div class="popup__field">
              <label for="name" class="popup__label">Имя *</label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                class="popup__input"
                :class="{ 'popup__input--error': error && !formData.name.trim() }"
                placeholder="Введите ваше имя"
                :disabled="isLoading"
                required
              />
            </div>
            
            <div class="popup__field">
              <label for="phone" class="popup__label">Телефон *</label>
              <input
                id="phone"
                :value="formData.phone"
                @input="onPhoneInput"
                type="tel"
                class="popup__input"
                :class="{ 'popup__input--error': error && (!formData.phone.trim() || !validatePhone(formData.phone)) }"
                placeholder="+7 (___) ___-__-__"
                :disabled="isLoading"
                required
              />
            </div>
            
            <div v-if="popupConfig.showEmail" class="popup__field">
              <label for="email" class="popup__label">Email <span v-if="!popupConfig.emailRequired">(необязательно)</span></label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                class="popup__input"
                :class="{ 'popup__input--error': error && popupConfig.showEmail && formData.email.trim() && !validateEmail(formData.email) }"
                placeholder="your@email.com"
                :disabled="isLoading"
              />
            </div>
            
            <div v-if="popupConfig.showMessage" class="popup__field">
              <label for="message" class="popup__label">Опишите ваш проект</label>
              <textarea
                id="message"
                v-model="formData.message"
                class="popup__textarea"
                placeholder="Расскажите о вашем проекте, целях и пожеланиях..."
                rows="4"
                :disabled="isLoading"
              ></textarea>
            </div>
          </div>
          
          <!-- Сообщение об ошибке -->
          <div v-if="error && !success" class="popup__error">
            ⚠️ {{ error }}
          </div>
          
          <!-- Кнопка отправки (меняется при успехе) -->
          <button 
            type="submit" 
            class="popup__submit" 
            :disabled="isLoading || success"
            :class="{ 'popup__submit--success': success }"
          >
            <template v-if="isLoading">
              <span class="spinner"></span> Отправка...
            </template>
            <template v-else-if="success">
              ✅ Успешно отправлено!
            </template>
            <template v-else>
              {{ popupConfig.submitText }}
            </template>
          </button>
          
          <!-- Дополнительная информация -->
          <p v-if="!success" class="popup__info">
            Нажимая кнопку, вы соглашаетесь с 
            <a href="/privacy" target="_blank" class="popup__link">политикой конфиденциальности</a>
          </p>
        </form>
        
        <div v-if="!success" class="popup__social">
          <p class="popup__social-text">Или напишите нам в мессенджеры:</p>
          <SocialIcons />
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  box-sizing: border-box;
  overflow-y: auto;
  backdrop-filter: blur(2px);
}

.popup {
  background: white;
  border-radius: 20px;
  padding: 40px;
  max-width: 500px;
  width: 100%;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: popupAppear 0.3s ease-out;
  margin: auto;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

@keyframes popupAppear {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.popup__close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  cursor: pointer;
  color: #6c757d;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.popup__close:hover {
  color: #495057;
  background: #e9ecef;
  border-color: #dee2e6;
  transform: scale(1.1);
}

.popup__close:focus {
  outline: 2px solid #3980ff;
  outline-offset: 2px;
  background: #e9ecef;
}

.popup__close:active {
  transform: scale(0.95);
}

.popup__content {
  text-align: center;
}

.popup__title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
  margin-top: 10px;
}

.popup__subtitle {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
  line-height: 1.5;
}

.popup__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.popup__field {
  text-align: left;
}

.popup__label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.popup__input,
.popup__textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s ease;
  box-sizing: border-box;
  font-family: inherit;
  background: #fff;
}

.popup__input:hover,
.popup__textarea:hover {
  border-color: #b3d4ff;
  background: #f8fbff;
}

.popup__input:focus,
.popup__textarea:focus {
  outline: none;
  border-color: #3980ff;
  box-shadow: 0 0 0 3px rgba(57, 128, 255, 0.1);
  background: #fff;
}

.popup__input--error {
  border-color: #ff4757 !important;
  background: #fff5f5 !important;
}

.popup__input--error:focus {
  border-color: #ff4757 !important;
  box-shadow: 0 0 0 3px rgba(255, 71, 87, 0.1) !important;
}

.popup__input::placeholder,
.popup__textarea::placeholder {
  color: #999;
  transition: color 0.3s ease;
}

.popup__input:hover::placeholder,
.popup__textarea:hover::placeholder {
  color: #666;
}

.popup__textarea {
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;
}

.popup__textarea:hover {
  border-color: #b3d4ff;
  background: #f8fbff;
}

.popup__error {
  color: #ff4757;
  font-size: 14px;
  text-align: center;
  padding: 10px;
  background: #fff5f5;
  border: 1px solid #ffcccc;
  border-radius: 8px;
  margin-top: 10px;
}

.popup__submit {
  background: #3980ff;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 15px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  width: 100%;
  position: relative;
  overflow: hidden;
}

.popup__submit::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.popup__submit:hover:not(:disabled) {
  background: #2a6ad8;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(57, 128, 255, 0.4);
}

.popup__submit:hover:not(:disabled)::before {
  left: 100%;
}

.popup__submit:focus:not(:disabled) {
  outline: 2px solid #3980ff;
  outline-offset: 2px;
  background: #2a6ad8;
  transform: translateY(-1px);
}

.popup__submit:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 10px rgba(57, 128, 255, 0.4);
}

.popup__submit:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.popup__social {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-top: 1px solid #e0e0e0;
  padding-top: 30px;
}

.popup__social-text {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  text-align: center;
}

@media (max-width: 768px) {
  .popup {
    padding: 30px 20px;
    margin: 20px;
  }
  
  .popup__title {
    font-size: 24px;
  }
  
  .popup-overlay {
    padding: 10px;
  }
  
  .popup__close {
    top: 15px;
    right: 15px;
    width: 35px;
    height: 35px;
    padding: 6px;
  }
}
</style>