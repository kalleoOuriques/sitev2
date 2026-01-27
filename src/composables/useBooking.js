import { ref, computed } from 'vue'

export function useBooking() {
  // Booking form data
  const checkIn = ref('')
  const checkOut = ref('')
  const guests = ref(2)
  const showCheckInCalendar = ref(false)
  const showCheckOutCalendar = ref(false)

  // WhatsApp number (replace with your actual number)
  const whatsappNumber = ref('5511999999999')

  // Current date for calendar
  const currentMonth = ref(new Date().getMonth())
  const currentYear = ref(new Date().getFullYear())

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ]

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  // Parse date string to Date object
  function parseDate(dateStr) {
    if (!dateStr) return null
    const parts = dateStr.split('/')
    if (parts.length !== 3) return null
    return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]))
  }

  // Generate calendar days for check-in
  const calendarDaysCheckIn = computed(() => {
    const firstDay = new Date(currentYear.value, currentMonth.value, 1)
    const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    const days = []
    
    for (let i = 0; i < startingDay; i++) {
      days.push({ day: '', disabled: true })
    }
    
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentYear.value, currentMonth.value, i)
      const isPast = date < today
      days.push({ 
        day: i, 
        disabled: isPast,
        date: date
      })
    }
    
    return days
  })

  // Generate calendar days for check-out (must be after check-in)
  const calendarDaysCheckOut = computed(() => {
    const firstDay = new Date(currentYear.value, currentMonth.value, 1)
    const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    const days = []
    
    for (let i = 0; i < startingDay; i++) {
      days.push({ day: '', disabled: true })
    }
    
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const checkInDate = parseDate(checkIn.value)
    let minCheckOutDate = today
    
    if (checkInDate) {
      minCheckOutDate = new Date(checkInDate)
      minCheckOutDate.setDate(minCheckOutDate.getDate() + 1)
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentYear.value, currentMonth.value, i)
      const isBeforeMinDate = date < minCheckOutDate
      days.push({ 
        day: i, 
        disabled: isBeforeMinDate,
        date: date
      })
    }
    
    return days
  })

  function prevMonth() {
    if (currentMonth.value === 0) {
      currentMonth.value = 11
      currentYear.value--
    } else {
      currentMonth.value--
    }
  }

  function nextMonth() {
    if (currentMonth.value === 11) {
      currentMonth.value = 0
      currentYear.value++
    } else {
      currentMonth.value++
    }
  }

  function selectDate(day, type) {
    if (day.disabled || !day.day) return
    
    const date = new Date(currentYear.value, currentMonth.value, day.day)
    const formatted = `${String(day.day).padStart(2, '0')}/${String(currentMonth.value + 1).padStart(2, '0')}/${currentYear.value}`
    
    if (type === 'checkIn') {
      checkIn.value = formatted
      showCheckInCalendar.value = false
      
      if (checkOut.value) {
        const checkOutDate = parseDate(checkOut.value)
        if (checkOutDate && checkOutDate <= date) {
          checkOut.value = ''
        }
      }
    } else {
      checkOut.value = formatted
      showCheckOutCalendar.value = false
    }
  }

  function toggleCalendar(type) {
    if (type === 'checkIn') {
      showCheckInCalendar.value = !showCheckInCalendar.value
      showCheckOutCalendar.value = false
    } else {
      showCheckOutCalendar.value = !showCheckOutCalendar.value
      showCheckInCalendar.value = false
    }
  }

  function closeCalendars() {
    showCheckInCalendar.value = false
    showCheckOutCalendar.value = false
  }

  function incrementGuests() {
    if (guests.value < 10) guests.value++
  }

  function decrementGuests() {
    if (guests.value > 1) guests.value--
  }

  function formatDateForMessage(dateStr) {
    return dateStr || 'Não selecionado'
  }

  function openWhatsApp() {
    const message = encodeURIComponent(
      `Olá! Gostaria de verificar a disponibilidade:\n\n` +
      `📅 Check-in: ${formatDateForMessage(checkIn.value)}\n` +
      `📅 Check-out: ${formatDateForMessage(checkOut.value)}\n` +
      `👥 Hóspedes: ${guests.value}\n\n` +
      `Aguardo retorno. Obrigado!`
    )
    
    window.open(`https://wa.me/${whatsappNumber.value}?text=${message}`, '_blank')
  }

  return {
    // State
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
    
    // Methods
    prevMonth,
    nextMonth,
    selectDate,
    toggleCalendar,
    closeCalendars,
    incrementGuests,
    decrementGuests,
    openWhatsApp
  }
}

