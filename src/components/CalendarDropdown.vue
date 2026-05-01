<script setup>
defineProps({
  monthNames: Array,
  dayNames: Array,
  currentMonth: Number,
  currentYear: Number,
  calendarDays: Array
})

defineEmits(['prevMonth', 'nextMonth', 'selectDate'])
</script>

<template>
  <div class="calendar-dropdown" @click.stop>
    <div class="calendar-header">
      <button @click="$emit('prevMonth')" class="calendar-nav">‹</button>
      <span class="calendar-month">{{ monthNames[currentMonth] }} {{ currentYear }}</span>
      <button @click="$emit('nextMonth')" class="calendar-nav">›</button>
    </div>
    <div class="calendar-weekdays">
      <span v-for="day in dayNames" :key="day">{{ day }}</span>
    </div>
    <div class="calendar-days">
      <button
        v-for="(day, index) in calendarDays"
        :key="index"
        :class="['calendar-day', { disabled: day.disabled, empty: !day.day }]"
        :disabled="day.disabled"
        @click="$emit('selectDate', day)"
      >
        {{ day.day }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.calendar-dropdown {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 320px;
  margin-bottom: 0.5rem;
  background: var(--color-white);
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  padding: 1.5rem;
  z-index: 100;
  transform-origin: bottom center;
  animation: scaleIn 0.2s ease-out;
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.calendar-nav {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: 1px solid var(--color-beige);
  color: var(--color-text);
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.calendar-nav:hover {
  background: var(--color-burgundy);
  border-color: var(--color-burgundy);
  color: var(--color-white);
}

.calendar-month {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-text);
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.calendar-weekdays span {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-light);
  text-align: center;
  padding: 0.35rem;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.35rem;
}

.calendar-day {
  aspect-ratio: 1;
  border-radius: 50%;
  background: transparent;
  border: none;
  font-family: var(--font-sans);
  font-size: 1rem;
  color: var(--color-text);
  transition: all 0.2s ease;
  min-width: 36px;
  min-height: 36px;
  cursor: pointer;
}

.calendar-day:not(.disabled):not(.empty):hover {
  background: var(--color-burgundy);
  color: var(--color-white);
}

.calendar-day.disabled {
  color: #ccc;
  cursor: not-allowed;
}

.calendar-day.empty {
  cursor: default;
}
</style>

