<template>
  <q-page class="topic-page q-pa-lg">

    <div class="topic-page__inner">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.TOPIC_OF_THE_WEEK') }}
      </h2>

      <q-card v-if="!selectedWeek" flat class="month-expansion q-mb-md static-panel">
        <div class="static-panel__header static-panel__header--month">
          <div class="static-panel__title">{{ currentMonth.title }}</div>
          <div class="static-panel__caption">{{ currentMonth.title1 }}</div>
        </div>

        <q-card flat class="week-card">
          <q-card-section>
            <p v-if="currentMonth.theme" class="text-subtitle1 text-primary q-mb-md">
              {{ currentMonth.theme }}
            </p>

            <div class="week-buttons">
              <q-btn
                v-for="week in currentMonth.weeks"
                :key="week.key"
                :label="weekButtonLabel(week)"
                color="primary"
                outline
                no-caps
                rounded
                class="week-button"
                @click="selectWeek(week.key)"
              />
            </div>
          </q-card-section>
        </q-card>
      </q-card>

      <q-card v-else flat class="month-expansion q-mb-md static-panel">
        <div class="static-panel__header static-panel__header--detail">
          <div class="static-panel__detail-title">{{ weekButtonLabel(selectedWeek) }}</div>
          <q-btn
            flat
            round
            dense
            color="white"
            icon="close"
            :aria-label="$t('COMMON.CLOSE', 'Close')"
            @click="closeWeek"
          />
        </div>

        <q-card flat class="month-content">
          <q-card-section>
            <template v-for="(definition, definitionIndex) in selectedWeek.definitions" :key="`def-${definitionIndex}`">
              <p class="text-subtitle2 text-primary q-mb-xs">{{ definition.label }}</p>
              <p class="q-mb-md">{{ definition.text }}</p>
            </template>

            <p class="text-subtitle1 text-primary q-mb-xs">
              {{ currentMonth.suggestedPointsLabel }}
            </p>

            <div class="week-items">
              <template v-for="(item, itemIndex) in selectedWeek.items" :key="`item-${itemIndex}`">
                <p
                  v-if="item.type === 'point'"
                  class="q-mb-sm text-weight-medium"
                >
                  <span class="week-item__number">{{ pointNumber(selectedWeek.items, itemIndex) }}.</span>
                  <span>{{ item.text }}</span>
                </p>
                <p
                  v-else-if="item.type === 'sub'"
                  class="q-mb-sm q-ml-lg"
                >
                  <span class="week-item__letter">{{ subLetter(selectedWeek.items, itemIndex) }}.</span>
                  <span>{{ item.text }}</span>
                </p>
                <p
                  v-else
                  class="q-mb-sm q-ml-xl text-italic text-grey-7"
                >
                  {{ item.text }}
                </p>
              </template>
            </div>

            <p class="text-subtitle1 text-primary q-mt-lg q-mb-xs">
              {{ currentMonth.conversationStart }}
            </p>
          </q-card-section>
        </q-card>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { buildMonths } from '../utils/annualSyllabus'

const { t, tm } = useI18n()

const months = computed(() => buildMonths(t, tm))

// Use the computer's current month to select the values to show.
const currentMonth = computed(
  () => months.value[new Date().getMonth()] || months.value[0],
)

const selectedWeekKey = ref(null)

const selectedWeek = computed(() =>
  selectedWeekKey.value
    ? currentMonth.value.weeks.find((week) => week.key === selectedWeekKey.value) || null
    : null,
)

const selectWeek = (key) => {
  selectedWeekKey.value = key
}

const closeWeek = () => {
  selectedWeekKey.value = null
}

const weekNumber = (key) => Number(key.replace('WEEK', '')) || 1

const weekLabel = (key) => {
  const number = weekNumber(key)
  return t('ANNUAL_SYLLABUS.WEEK_LABEL', { week: number }) || `Week ${number}`
}

// The ANNUAL_SYLLABUS values already include "Week N:" / "Semana N:",
// so strip that prefix instead of adding it a second time.
const weekTopic = (week) => {
  const number = weekNumber(week.key)
  const text = String(week.issue || '').trim()
  const prefix = new RegExp(`^(?:Week|Semana)\\s*${number}\\s*:?\\s*`, 'i')
  return text.replace(prefix, '').trim() || weekLabel(week.key)
}

const weekButtonLabel = (week) => `${weekLabel(week.key)}: ${weekTopic(week)}`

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
</script>

<style scoped>
.topic-page {
  background: #f7f9ff;
}

.topic-page__inner {
  max-width: 900px;
  margin: 0 auto;
}

.week-card {
  background: #fff;
}

.week-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.week-button {
  width: 100%;
  text-align: left;
  padding: 2px 10px;
  min-height: 0;
}

.week-items p {
  line-height: 1.55;
}

.week-item__number,
.week-item__letter {
  display: inline-block;
  min-width: 1.5rem;
  font-weight: 600;
}

.static-panel__header {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  padding: 10px 16px;
}

.static-panel__header--month {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 8px 16px;
}

.static-panel__header--detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.static-panel__detail-title {
  flex: 1;
}

.static-panel__title {
  font-size: 1rem;
  line-height: 1.2;
}

.static-panel__caption {
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.2;
  opacity: 0.9;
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

.month-expansion {
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
  overflow: hidden;
}
</style>
