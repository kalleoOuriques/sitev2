<script setup>
import { useBooking } from '../composables/useBooking'
import CalendarDropdown from './CalendarDropdown.vue'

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
    <div class="booking-card">
      <div class="booking-form">
        <div class="form-row">
          <!-- Check-in Date -->
          <div class="form-group">
            <label class="form-label">CHECK-IN</label>
            <div class="date-selector" @click.stop="toggleCalendar('checkIn')">
              <div class="date-display">
                <span class="date-day">{{ checkIn ? checkIn.split('/')[0] : '--' }}</span>
                <span class="date-month">{{ checkIn ? monthNames[parseInt(checkIn.split('/')[1]) - 1]?.substring(0, 3) : 'Mês' }}</span>
              </div>
              <span class="dropdown-icon">▼</span>
            </div>
            
            <CalendarDropdown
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
          <div class="form-group">
            <label class="form-label">CHECK-OUT</label>
            <div class="date-selector" @click.stop="toggleCalendar('checkOut')">
              <div class="date-display">
                <span class="date-day">{{ checkOut ? checkOut.split('/')[0] : '--' }}</span>
                <span class="date-month">{{ checkOut ? monthNames[parseInt(checkOut.split('/')[1]) - 1]?.substring(0, 3) : 'Mês' }}</span>
              </div>
              <span class="dropdown-icon">▼</span>
            </div>
            
            <CalendarDropdown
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
          <div class="form-group">
            <label class="form-label">HÓSPEDES</label>
            <div class="guests-selector">
              <button @click="decrementGuests" class="guests-btn">−</button>
              <span class="guests-count">{{ String(guests).padStart(2, '0') }}</span>
              <button @click="incrementGuests" class="guests-btn">+</button>
            </div>
          </div>

          <!-- Check Availability Button -->
          <div class="form-group form-group-button">
            <button @click="openWhatsApp" class="availability-btn">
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
}

.form-group-button {
  flex: 1;
  min-width: 180px;
  max-width: 200px;
}

.form-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  color: var(--color-text-light);
  margin-bottom: 0.75rem;
  text-align: left;
}

.date-selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--color-beige);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: var(--color-white);
  height: 70px;
}

.date-selector:hover {
  border-color: var(--color-burgundy);
}

.date-display {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.date-day {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 500;
  color: var(--color-text);
}

.date-month {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  color: var(--color-text-light);
  text-transform: capitalize;
}

.dropdown-icon {
  font-size: 0.7rem;
  color: var(--color-text-light);
}

/* Guests Selector */
.guests-selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-beige);
  border-radius: 4px;
  background: var(--color-white);
  height: 70px;
}

.guests-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-cream);
  border: 1px solid var(--color-beige);
  color: var(--color-text);
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  cursor: pointer;
}

.guests-btn:hover {
  background: var(--color-burgundy);
  border-color: var(--color-burgundy);
  color: var(--color-white);
}

.guests-count {
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 500;
  color: var(--color-text);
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
  font-size: 0.9rem;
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

