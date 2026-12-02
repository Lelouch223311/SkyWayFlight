<script setup>

import { computed, ref } from 'vue'

const flights = [
  { id: 1, city: 'Стамбул', country: 'Турция', code: 'IST', from: 'Москва', fromCode: 'SVO', date: '12 июн — 19 июн', duration: '5 ч 10 мин', price: 24800, tag: 'Популярное', emoji: '🕌', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=85' },
  { id: 2, city: 'Тбилиси', country: 'Грузия', code: 'TBS', from: 'Москва', fromCode: 'VKO', date: '18 июн — 25 июн', duration: '2 ч 45 мин', price: 17300, tag: 'Выгодная цена', emoji: '🏙️', image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1000&q=85' },
  { id: 3, city: 'Ереван', country: 'Армения', code: 'EVN', from: 'Москва', fromCode: 'SVO', date: '21 июн — 28 июн', duration: '3 ч 05 мин', price: 19600, tag: 'Прямой рейс', emoji: '⛰️', image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1000&q=85' },
  { id: 4, city: 'Анталья', country: 'Турция', code: 'AYT', from: 'Москва', fromCode: 'DME', date: '05 июл — 12 июл', duration: '4 ч 30 мин', price: 31200, tag: 'Море зовёт', emoji: '🏖️', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85' },
  { id: 5, city: 'Баку', country: 'Азербайджан', code: 'GYD', from: 'Москва', fromCode: 'VKO', date: '14 июл — 20 июл', duration: '3 ч 00 мин', price: 22100, tag: 'Новый маршрут', emoji: '🌆', image: 'https://images.unsplash.com/photo-1596306499398-8d88944a5ec4?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
]

const search = ref('')
const filter = ref('all')
const sort = ref('recommended')
const selectedFlight = ref(null)
const passengers = ref(1)
const notice = ref('')

const filteredFlights = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('ru')
  let result = flights.filter((flight) => `${flight.city} ${flight.country} ${flight.code}`.toLocaleLowerCase('ru').includes(query))
  if (filter.value === 'budget') result = result.filter((flight) => flight.price <= 20000)
  if (sort.value === 'price') result = [...result].sort((a, b) => a.price - b.price)
  return result
})

const money = (value) => new Intl.NumberFormat('ru-RU').format(value) + ' ₽'

function book(flight) {
  selectedFlight.value = flight
  passengers.value = 1
}

function confirmBooking() {
  if (!selectedFlight.value) return
  notice.value = `Заявка на рейс в ${selectedFlight.value.city} оформлена! Это демо-витрина.`
  selectedFlight.value = null
  setTimeout(() => { notice.value = '' }, 4500)
}
</script>
<template>  

  <div class="min-h-screen">
    <header class="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
      <a href="#home" class="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-900"><span class="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-200">✈</span>skyway<span class="-ml-2 text-blue-600">.</span></a>
      <nav class="hidden gap-8 text-sm font-semibold text-slate-500 md:flex"><a href="#destinations" class="hover:text-blue-600">Направления</a><a href="#benefits" class="hover:text-blue-600">Почему мы</a></nav>
      <a href="#destinations" class="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-blue-600">Найти билет</a>
    </header>

    <main id="home" class="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
      <section class="relative mt-3 overflow-hidden rounded-[2rem] bg-[#10264d] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
        <div class="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div class="absolute inset-y-0 right-0 hidden w-1/2 bg-cover bg-center opacity-45 md:block" style="background-image:linear-gradient(90deg,#10264d 0%,transparent 65%),url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85')"></div>
        <div class="relative max-w-2xl">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-blue-100"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Ваше следующее путешествие начинается здесь</span>
          <h1 class="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">Мир ближе,<br><span class="text-blue-300">чем кажется.</span></h1>
          <p class="mt-5 max-w-lg text-base leading-7 text-blue-100/80 sm:text-lg">Выбирайте направление, находите выгодные билеты и отправляйтесь за впечатлениями.</p>
          <a href="#destinations" class="mt-8 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#10264d] shadow-xl transition hover:-translate-y-0.5">Смотреть направления ↗</a>
        </div>
        <div class="relative mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/15 pt-5 text-xs text-blue-100/75"><div><strong class="block text-lg text-white">5</strong>направлений</div><div><strong class="block text-lg text-white">Лучшие</strong>цены сезона</div><div><strong class="block text-lg text-white">Просто</strong>выбрать билет</div></div>
      </section>

      <section id="destinations" class="pt-16 sm:pt-20">
        <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p class="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600">Подборка для вас</p><h2 class="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Куда полетим?</h2><p class="mt-2 text-slate-500">Популярные маршруты и цены на ближайшие даты</p></div>
          <label class="relative block w-full sm:max-w-xs"><span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">⌕</span><input v-model="search" type="search" placeholder="Город или страна" class="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"></label>
        </div>
        <div class="mt-7 flex flex-wrap items-center justify-between gap-3"><div class="flex gap-2"><button @click="filter='all'" class="rounded-full px-4 py-2 text-sm font-bold" :class="filter==='all'?'bg-blue-600 text-white':'bg-white text-slate-500 ring-1 ring-slate-200'">Все рейсы</button><button @click="filter='budget'" class="rounded-full px-4 py-2 text-sm font-bold" :class="filter==='budget'?'bg-blue-600 text-white':'bg-white text-slate-500 ring-1 ring-slate-200'">До 20 000 ₽</button></div><label class="flex items-center gap-2 text-sm text-slate-500">Сортировка<select v-model="sort" class="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700"><option value="recommended">По популярности</option><option value="price">Сначала дешевле</option></select></label></div>
        <div v-if="filteredFlights.length" class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="flight in filteredFlights" :key="flight.id" class="group overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div class="relative h-52 overflow-hidden"><img :src="flight.image" :alt="`${flight.city}, ${flight.country}`" loading="lazy" class="h-full w-full object-cover transition duration-700 group-hover:scale-105"><div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"></div><span class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-slate-700">{{ flight.tag }}</span><span class="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-2xl bg-white/90 text-xl">{{ flight.emoji }}</span><div class="absolute bottom-4 left-5 text-white"><p class="text-2xl font-extrabold">{{ flight.city }}</p><p class="text-sm font-semibold text-white/85">{{ flight.country }}</p></div></div>
            <div class="p-5"><div class="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"><div><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">{{ flight.from }}</p><p class="mt-0.5 font-extrabold">{{ flight.fromCode }}</p></div><div class="flex flex-1 items-center px-3"><span class="h-px flex-1 bg-slate-300"></span><span class="mx-2 text-blue-500">✈</span><span class="h-px flex-1 bg-slate-300"></span></div><div class="text-right"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">{{ flight.country }}</p><p class="mt-0.5 font-extrabold">{{ flight.code }}</p></div></div>
              <div class="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500"><span>▦ &nbsp;{{ flight.date }}</span><span>◷ &nbsp;{{ flight.duration }}</span></div><div class="mt-5 flex items-end justify-between border-t border-slate-100 pt-4"><div><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Туда-обратно</p><p class="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">{{ money(flight.price) }}</p></div><button @click="book(flight)" class="rounded-xl bg-blue-600 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-blue-700 active:scale-95">Выбрать</button></div>
            </div>
          </article>
        </div>
        <div v-else class="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"><p class="text-lg font-bold text-slate-700">Ничего не найдено</p><p class="mt-1 text-sm text-slate-500">Попробуйте изменить запрос или фильтр.</p></div>
      </section>

      <section id="benefits" class="mt-16 grid gap-4 rounded-[1.75rem] bg-blue-50 p-6 sm:grid-cols-3 sm:p-8"><div class="flex gap-3"><span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-xl">💳</span><div><h3 class="font-extrabold">Прозрачные цены</h3><p class="mt-1 text-sm leading-5 text-slate-500">Стоимость билета видна сразу — без сюрпризов.</p></div></div><div class="flex gap-3"><span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-xl">🧭</span><div><h3 class="font-extrabold">Удобный выбор</h3><p class="mt-1 text-sm leading-5 text-slate-500">Поиск и фильтры помогут быстро найти маршрут.</p></div></div><div class="flex gap-3"><span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-xl">✨</span><div><h3 class="font-extrabold">Вдохновение рядом</h3><p class="mt-1 text-sm leading-5 text-slate-500">Пять идей для поездки уже ждут вас.</p></div></div></section>
      <footer class="flex flex-col justify-between gap-2 py-8 text-xs text-slate-400 sm:flex-row"><span>© 2026 Skyway. Проект для портфолио</span><span>Цены и направления приведены для примера.</span></footer>
    </main>

    <Teleport to="body"><div v-if="selectedFlight" class="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" @click.self="selectedFlight=null"><section class="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-2xl sm:p-8" role="dialog" aria-modal="true"><div class="flex items-start justify-between"><div><p class="text-xs font-extrabold uppercase tracking-widest text-blue-600">Бронирование</p><h2 class="mt-2 text-2xl font-extrabold">{{ selectedFlight.city }}, {{ selectedFlight.country }}</h2></div><button @click="selectedFlight=null" aria-label="Закрыть" class="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-lg">×</button></div><div class="mt-5 rounded-2xl bg-slate-50 p-4 text-sm"><div class="flex justify-between"><span class="text-slate-500">Маршрут</span><strong>{{ selectedFlight.fromCode }} → {{ selectedFlight.code }}</strong></div><div class="mt-3 flex justify-between"><span class="text-slate-500">Даты</span><strong>{{ selectedFlight.date }}</strong></div><div class="mt-3 flex justify-between"><span class="text-slate-500">Тип билета</span><strong>Туда-обратно</strong></div></div><label class="mt-5 block text-sm font-bold">Количество пассажиров<select v-model.number="passengers" class="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option v-for="count in 5" :key="count" :value="count">{{ count }} {{ count===1?'пассажир':count<5?'пассажира':'пассажиров' }}</option></select></label><div class="mt-5 flex items-end justify-between border-t border-slate-100 pt-4"><span class="text-sm text-slate-500">Итого</span><strong class="text-2xl font-extrabold">{{ money(selectedFlight.price * passengers) }}</strong></div><button @click="confirmBooking" class="mt-5 w-full rounded-xl bg-blue-600 py-3.5 font-extrabold text-white hover:bg-blue-700">Подтвердить заявку</button><p class="mt-3 text-center text-xs leading-5 text-slate-400">Демо: настоящая оплата не выполняется.</p></section></div></Teleport>
    <Transition enter-active-class="transition duration-300" enter-from-class="translate-y-3 opacity-0" leave-active-class="transition duration-200" leave-to-class="translate-y-3 opacity-0"><div v-if="notice" class="fixed bottom-5 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-2xl bg-slate-900 px-5 py-4 text-center text-sm font-semibold text-white shadow-xl">{{ notice }}</div></Transition>
  </div>
</template>