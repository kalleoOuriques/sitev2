<script setup>
import { ref, watch, nextTick, computed, onMounted, onUnmounted } from 'vue'
import { useBooking } from '../composables/useBooking'
import CalendarDropdown from './CalendarDropdown.vue'

const calendarCheckInRef = ref(null)
const calendarCheckOutRef = ref(null)
const bookingCardRef = ref(null)
const bookingCardPulse = ref(false)
const BOOKING_SCROLL_MOBILE_BREAKPOINT = '(max-width: 768px)'

/** Já clicou em +/− dos hóspedes (pelo menos uma vez) */
const guestsInteracted = ref(false)
/** 1 s sem novo clique em +/− após a última interação */
const guestsSettledAfter = ref(false)
let guestSettleTimer = null
let bookingCardPulseTimer = null

const flowCompleted = ref(false)

const {
  checkIn,
  checkOut,
  guests,
  showCheckInCalendar,
  showCheckOutCalendar,
  currentMonth,
  currentYear,
  monthNames,
  dayNames,
  calendarDaysCheckIn,
  calendarDaysCheckOut,
  prevMonth,
  nextMonth,
  selectDate,
  toggleCalendar,
  closeCalendars,
  incrementGuests,
  decrementGuests,
  openWhatsApp
} = useBooking()

const pulseTarget = computed(() => {
  if (flowCompleted.value) return null
  if (!checkIn.value) return 'checkin'
  if (!checkOut.value) return 'checkout'
  if (!guestsInteracted.value) return 'guests'
  if (!guestsSettledAfter.value) return null
  return 'verify'
})

function clearGuestSettleTimer() {
  if (guestSettleTimer != null) {
    clearTimeout(guestSettleTimer)
    guestSettleTimer = null
  }
}

function clearBookingCardPulseTimer() {
  if (bookingCardPulseTimer != null) {
    clearTimeout(bookingCardPulseTimer)
    bookingCardPulseTimer = null
  }
}

function triggerBookingCardPulse() {
  bookingCardPulse.value = false
  clearBookingCardPulseTimer()

  requestAnimationFrame(() => {
    bookingCardPulse.value = true
    bookingCardPulseTimer = setTimeout(() => {
      bookingCardPulse.value = false
      bookingCardPulseTimer = null
    }, 1650)
  })
}

/** A cada clique em +/−: reinicia contagem de 1 s até liberar o pulso em “Verificar”. */
function scheduleGuestsSettled() {
  guestsInteracted.value = true
  guestsSettledAfter.value = false
  clearGuestSettleTimer()
  guestSettleTimer = setTimeout(() => {
    guestsSettledAfter.value = true
    guestSettleTimer = null
  }, 1000)
}

function onGuestDecrement() {
  decrementGuests()
  scheduleGuestsSettled()
}

function onGuestIncrement() {
  incrementGuests()
  scheduleGuestsSettled()
}

function onOpenWhatsApp() {
  flowCompleted.value = true
  openWhatsApp()
}

watch(checkIn, (v) => {
  if (!v) {
    guestsInteracted.value = false
    guestsSettledAfter.value = false
    flowCompleted.value = false
    clearGuestSettleTimer()
  }
})

watch(checkOut, (v) => {
  if (!v) {
    guestsInteracted.value = false
    guestsSettledAfter.value = false
    clearGuestSettleTimer()
  }
})

function handleBookingHighlightRequest() {
  triggerBookingCardPulse()
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('booking-card-highlight', handleBookingHighlightRequest)
  }
})

onUnmounted(() => {
  clearGuestSettleTimer()
  clearBookingCardPulseTimer()
  if (typeof window !== 'undefined') {
    window.removeEventListener('booking-card-highlight', handleBookingHighlightRequest)
  }
})

function scrollCalendarIntoView(componentInstance) {
  const el = componentInstance?.$el
  if (!el || typeof el.scrollIntoView !== 'function') return
  el.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    inline: 'center',
  })
}

watch(showCheckInCalendar, async (open) => {
  if (!open) return
  await nextTick()
  scrollCalendarIntoView(calendarCheckInRef.value)
})

watch(showCheckOutCalendar, async (open) => {
  if (!open) return
  await nextTick()
  scrollCalendarIntoView(calendarCheckOutRef.value)
})

function scrollBookingCardIntoView() {
  if (
    typeof window === 'undefined' ||
    !window.matchMedia(BOOKING_SCROLL_MOBILE_BREAKPOINT).matches
  ) {
    return
  }

  const el = bookingCardRef.value
  if (!el || typeof el.scrollIntoView !== 'function') return
  el.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    inline: 'center',
  })
}

watch([checkIn, checkOut], async () => {
  if (!checkIn.value && !checkOut.value) return
  await nextTick()
  scrollBookingCardIntoView()
})

function handleClickOutside(event) {
  const calendarElements = document.querySelectorAll('.calendar-dropdown, .date-selector')
  let clickedInside = false
  
  calendarElements.forEach(el => {
    if (el.contains(event.target)) {
      clickedInside = true
    }
  })
  
  if (!clickedInside) {
    closeCalendars()
  }
}
</script>

<template>
  <div id="disponibilidade" class="booking-wrapper" @click="handleClickOutside">
    <div ref="bookingCardRef" class="booking-card" :class="{ 'booking-card-pulse': bookingCardPulse }">
      <div class="booking-form">
        <div class="form-row">
          <!-- Check-in Date -->
          <div class="form-group" :class="{ 'booking-hint-pulse': pulseTarget === 'checkin' }">
            <label class="form-label">CHECK-IN</label>
            <div class="date-selector" @click.stop="toggleCalendar('checkIn')">
              <div class="date-display">
                <span class="date-day">{{ checkIn ? checkIn.split('/')[0] : '--' }}</span>
                <span class="date-month">{{ checkIn ? monthNames[parseInt(checkIn.split('/')[1]) - 1]?.substring(0, 3) : 'Mês' }}</span>
              </div>
              <span class="dropdown-icon">▼</span>
            </div>
            
            <CalendarDropdown
              ref="calendarCheckInRef"
              v-if="showCheckInCalendar"
              :month-names="monthNames"
              :day-names="dayNames"
              :current-month="currentMonth"
              :current-year="currentYear"
              :calendar-days="calendarDaysCheckIn"
              @prev-month="prevMonth"
              @next-month="nextMonth"
              @select-date="(day) => selectDate(day, 'checkIn')"
            />
          </div>

          <!-- Check-out Date -->
          <div class="form-group" :class="{ 'booking-hint-pulse': pulseTarget === 'checkout' }">
            <label class="form-label">CHECK-OUT</label>
            <div class="date-selector" @click.stop="toggleCalendar('checkOut')">
              <div class="date-display">
                <span class="date-day">{{ checkOut ? checkOut.split('/')[0] : '--' }}</span>
                <span class="date-month">{{ checkOut ? monthNames[parseInt(checkOut.split('/')[1]) - 1]?.substring(0, 3) : 'Mês' }}</span>
              </div>
              <span class="dropdown-icon">▼</span>
            </div>
            
            <CalendarDropdown
              ref="calendarCheckOutRef"
              v-if="showCheckOutCalendar"
              :month-names="monthNames"
              :day-names="dayNames"
              :current-month="currentMonth"
              :current-year="currentYear"
              :calendar-days="calendarDaysCheckOut"
              @prev-month="prevMonth"
              @next-month="nextMonth"
              @select-date="(day) => selectDate(day, 'checkOut')"
            />
          </div>

          <!-- Guests -->
          <div class="form-group" :class="{ 'booking-hint-pulse': pulseTarget === 'guests' }">
            <label class="form-label">HÓSPEDES</label>
            <div class="guests-selector">
              <button type="button" @click.stop="onGuestDecrement" class="guests-btn">−</button>
              <span class="guests-count">{{ String(guests).padStart(2, '0') }}</span>
              <button type="button" @click.stop="onGuestIncrement" class="guests-btn">+</button>
            </div>
          </div>

          <!-- Check Availability Button -->
          <div
            class="form-group form-group-button"
            :class="{ 'booking-hint-pulse': pulseTarget === 'verify' }"
          >
            <button type="button" @click="onOpenWhatsApp" class="availability-btn">
              Verificar Disponibilidade
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.booking-wrapper {
  position: relative;
  z-index: 20;
  display: flex;
  justify-content: center;
  padding: 0 1rem;
  margin-top: -100px;
  margin-bottom: -80px;
}

.booking-card {
  background: rgba(255,255,255,0.98);
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  padding: 2rem 2.5rem;
  width: 100%;
  max-width: 1000px;
}

.booking-card.booking-card-pulse {
  animation: bookingCardHintOnce 1.65s ease-in-out 1 forwards;
}

.booking-form {
  width: 100%;
}

.form-row {
  display: flex;
  gap: 1.25rem;
  align-items: flex-end;
  flex-wrap: wrap;
  justify-content: center;
}

.form-group {
  position: relative;
  flex: 1;
  min-width: 180px;
  max-width: 200px;
  overflow: visible;
}

.form-group-button {
  flex: 1;
  min-width: 180px;
  max-width: 200px;
  overflow: visible;
}

/* Um único flash: preenchimento sólido no fundo da “caixa” (campo / botão) */
.form-group.booking-hint-pulse .date-selector,
.form-group.booking-hint-pulse .guests-btn {
  animation: bookingFieldHintOnce 1.65s ease-in-out 1 forwards;
}

.form-group-button.booking-hint-pulse .availability-btn {
  animation: bookingBtnHintOnce 1.65s ease-in-out 1 forwards;
}

@keyframes bookingFieldHintOnce {
  0% {
    background-color: rgba(74, 31, 36, 0.42);
    border-color: var(--color-burgundy-dark);
    color: var(--color-white);
  }
  100% {
    background-color: var(--color-cream);
    border-color: var(--color-beige);
    color: var(--color-text);
  }
}

@keyframes bookingBtnHintOnce {
  0% {
    background-color: var(--color-white);
    color: var(--color-burgundy);
    border-color: var(--color-burgundy);
  }
  100% {
    background-color: var(--color-burgundy);
    color: var(--color-white);
    border-color: var(--color-burgundy);
  }
}

@keyframes bookingCardHintOnce {
  0% {
    background-color: var(--color-burgundy);
    box-shadow: 0 0 0 4px rgba(114, 47, 55, 0.34), 0 24px 70px rgba(74, 31, 36, 0.32);
    transform: scale(1.01);
  }
  100% {
    background-color: rgba(255,255,255,0.98);
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .form-group.booking-hint-pulse .date-selector,
  .form-group.booking-hint-pulse .guests-btn {
    animation: none;
    background-color: rgba(74, 31, 36, 0.35);
    border-color: var(--color-burgundy-dark);
    color: var(--color-white);
  }

  .form-group-button.booking-hint-pulse .availability-btn {
    animation: none;
    background-color: var(--color-white);
    color: var(--color-burgundy);
    border-color: var(--color-burgundy);
  }

  .booking-card.booking-card-pulse {
    animation: none;
    background-color: var(--color-burgundy);
    box-shadow: 0 0 0 4px rgba(114, 47, 55, 0.34), 0 24px 70px rgba(74, 31, 36, 0.32);
  }
}

.form-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--color-text-light);
  margin-bottom: 0.75rem;
  text-align: left;
}

.date-selector {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0.8rem 1rem;
  border: 1px solid var(--color-beige);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: var(--color-white);
  height: 64px;
}

.date-selector:hover {
  border-color: var(--color-burgundy);
}

.date-display {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
  text-align: center;
}

.date-day {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 500;
  color: var(--color-text);
}

.date-month {
  font-family: var(--font-sans);
  font-size: 1.1rem;
  color: var(--color-text-light);
  text-transform: capitalize;
}

.dropdown-icon {
  font-size: 0.7rem;
  color: var(--color-text-light);
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

/* Guests Selector */
.guests-selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0;
  border: 1px solid var(--color-beige);
  border-radius: 4px;
  background: var(--color-white);
  height: 70px;
  overflow: hidden;
}

.guests-btn {
  width: 56px;
  height: 100%;
  border-radius: 0;
  background: var(--color-cream);
  border: none;
  color: var(--color-text);
  font-size: 1.5rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.guests-btn:hover {
  background: var(--color-burgundy);
  color: var(--color-white);
}

.guests-btn:active {
  background: var(--color-burgundy-dark);
  color: var(--color-white);
}

.guests-count {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 500;
  color: var(--color-text);
  flex: 1;
  text-align: center;
}

/* Availability Button */
.availability-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 70px;
  padding: 1rem 1.5rem;
  background: var(--color-burgundy);
  border-radius: 4px;
  color: var(--color-white);
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  transition: all 0.3s ease;
  border: 1px solid var(--color-burgundy);
  cursor: pointer;
}

.availability-btn:hover {
  background: var(--color-burgundy-dark);
  border-color: var(--color-burgundy-dark);
}

@media (max-width: 768px) {
  .booking-wrapper {
    margin-top: -40px;
    margin-bottom: -50px;
  }

  .booking-card {
    padding: 1.5rem;
    max-width: 100%;
  }

  .form-row {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  .form-group,
  .form-group-button {
    max-width: 100%;
  }
}
</style>
