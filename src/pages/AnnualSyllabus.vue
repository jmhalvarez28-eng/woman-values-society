<template>
  <q-page class="q-pa-lg">

    <div class="syllabus-page">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.ANNUAL_SYLLABUS') }}
      </h2>

      <q-expansion-item
        v-for="month in months"
        :key="month.key"
        :label="month.title"
        :caption="month.title1"
        group="annual-syllabus-months"
        header-class="month-header"
        expand-icon-class="text-white"
        class="month-expansion q-mb-md"
        :ref="(el) => setMonthRef(month.key, el)"
        @after-show="scrollToMonth(month.key)"
      >
        <q-card flat class="month-content">
          <q-card-section>
            <p v-if="month.theme" class="text-subtitle1 text-primary q-mb-md">
              {{ month.theme }}
            </p>

            <div
              v-for="week in month.weeks"
              :key="week.key"
              class="week-block q-mb-lg"
            >
              <div class="text-subtitle1 text-weight-bold text-primary q-mb-sm">
                {{ week.issue }}
              </div>

              <div
                v-for="(def, defIdx) in week.definitions"
                :key="defIdx"
                class="q-mb-md"
              >
                <div class="text-body2 text-weight-bold q-mb-xs">
                  {{ def.label }}
                </div>
                <p class="text-body2 q-mb-none">{{ def.text }}</p>
              </div>

              <div v-if="week.items.length">
                <div class="text-body2 text-weight-bold q-mb-xs">
                  {{ month.suggestedPointsLabel }}
                </div>
                <div
                  v-for="(item, idx) in week.items"
                  :key="idx"
                  class="week-item"
                  :class="{
                    'week-item--sub': item.type === 'sub',
                    'week-item--def': item.type === 'def',
                  }"
                >
                  <span v-if="item.type === 'point'" class="week-item__number">{{ pointNumber(week.items, idx) }}.</span>
                  <span v-else-if="item.type === 'sub'" class="week-item__letter">{{ subLetter(week.items, idx) }}.</span>
                  <span>{{ item.text }}</span>
                </div>
              </div>

              <div class="week-conversation q-mt-sm">
                {{ month.conversationStart }}
              </div>
            </div>
          </q-card-section>
        </q-card>
      </q-expansion-item>
    </div>
  </q-page>
</template>

<script setup>
import { computed, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { buildMonths } from '../utils/annualSyllabus'

const { t, tm } = useI18n()

const monthRefs = {}

const setMonthRef = (key, el) => {
  if (el) monthRefs[key] = el
}

const scrollToMonth = async (key) => {
  await nextTick()
  const el = monthRefs[key]?.$el
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const pointNumber = (items, idx) => {
  let count = 0
  for (let i = 0; i <= idx; i++) {
    if (items[i].type === 'point') count++
  }
  return count
}

const subLetter = (items, idx) => {
  let count = 0
  for (let i = 0; i <= idx; i++) {
    if (items[i].type === 'point') count = 0
    if (items[i].type === 'sub') count++
  }
  const base = 'abcdefghijklmnopqrstuvwxyz'
  if (count <= 0) return 'a'
  if (count <= base.length) return base[count - 1]
  return count.toString()
}

const months = computed(() => buildMonths(t, tm))
</script>

<style scoped>
.syllabus-page {
  max-width: 1000px;
  margin: 0 auto;
}

.month-expansion {
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
  overflow: hidden;
  scroll-margin-top: 80px;
}

:deep(.month-header) {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
}

:deep(.month-header .q-item__label),
:deep(.month-header .q-item__label--caption) {
  color: #fff;
  opacity: 1;
}

:deep(.month-header .q-expansion-item__toggle-icon) {
  color: #fff;
}

:deep(.month-header .q-focus-helper) {
  background: #fff;
}

.month-content {
  background: #fff;
}

.week-block + .week-block {
  padding-top: 1rem;
  border-top: 1px solid rgba(27, 27, 80, 0.08);
}

.week-item {
  margin-bottom: 0.35rem;
  color: #1b1b50;
}

.week-item__number {
  display: inline-block;
  min-width: 1.5rem;
  font-weight: 600;
}

.week-item__letter {
  display: inline-block;
  min-width: 1.5rem;
  font-weight: 600;
}

.week-item--sub {
  margin-left: 1.25rem;
}

.week-item--def {
  margin-left: 1.25rem;
  color: #6b6b85;
  font-size: 0.85rem;
}

.week-conversation {
  color: #5a5a7a;
  font-style: italic;
  font-size: 0.9rem;
}
</style>
