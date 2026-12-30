<template>
  <q-page ref="pageRef" class="q-pa-lg">
    <div class="alpha-page__inner">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.ALPHABETICAL_WEEKLY_TOPIC') }}
      </h2>

      <div v-if="!selected" class="alpha-table-wrapper">
        <table class="alpha-table">
          <thead>
            <tr>
              <th>{{ $t('ALPHABETICAL_TOPIC.NAME') }}</th>
              <th>{{ $t('ALPHABETICAL_TOPIC.MONTH') }}</th>
              <th class="alpha-table__week-head">
                {{ $t('ALPHABETICAL_TOPIC.WEEK') }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row.key"
              class="alpha-row"
              tabindex="0"
              role="button"
              @click="selectRow(row)"
              @keydown.enter.prevent="selectRow(row)"
              @keydown.space.prevent="selectRow(row)"
            >
              <td>{{ row.name }}</td>
              <td>{{ row.month }}</td>
              <td class="alpha-table__week-cell">{{ row.week }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <q-card v-else flat class="month-expansion q-mb-md static-panel">
        <div class="static-panel__header static-panel__header--detail">
          <div class="static-panel__detail-text">
            <div class="static-panel__detail-title">{{ detailTitle(selected) }}</div>
            <div class="static-panel__caption">{{ selected.month }}</div>
          </div>
          <q-btn
            flat
            round
            dense
            color="white"
            icon="close"
            :aria-label="$t('COMMON.CLOSE', 'Close')"
            @click="closeDetail"
          />
        </div>

        <q-card flat class="month-content">
          <q-card-section>
            <template
              v-for="(definition, definitionIndex) in selected.weekData.definitions"
              :key="`def-${definitionIndex}`"
            >
              <p class="text-subtitle2 text-primary q-mb-xs">{{ definition.label }}</p>
              <p class="q-mb-md">{{ definition.text }}</p>
            </template>

            <p class="text-subtitle1 text-primary q-mb-xs">
              {{ selected.monthMeta.suggestedPointsLabel }}
            </p>

            <div class="week-items">
              <template
                v-for="(item, itemIndex) in selected.weekData.items"
                :key="`item-${itemIndex}`"
              >
                <p v-if="item.type === 'point'" class="q-mb-sm text-weight-medium">
                  <span class="week-item__number">
                    {{ pointNumber(selected.weekData.items, itemIndex) }}.
                  </span>
                  <span>{{ item.text }}</span>
                </p>
                <p v-else-if="item.type === 'sub'" class="q-mb-sm q-ml-lg">
                  <span class="week-item__letter">
                    {{ subLetter(selected.weekData.items, itemIndex) }}.
                  </span>
                  <span>{{ item.text }}</span>
                </p>
                <p v-else class="q-mb-sm q-ml-xl text-italic text-grey-7">
                  {{ item.text }}
                </p>
              </template>
            </div>

            <p class="text-subtitle1 text-primary q-mt-lg q-mb-xs">
              {{ selected.monthMeta.conversationStart }}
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
import { scroll } from 'quasar'
import { buildMonths, getWeekTopic } from '../utils/annualSyllabus'

const { getScrollTarget, setVerticalScrollPosition } = scroll

const { t, tm, locale } = useI18n()
const pageRef = ref(null)

const scrollToTop = () => {
  const el = pageRef.value?.$el || pageRef.value
  if (!el) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const target = getScrollTarget(el)
  setVerticalScrollPosition(target, 0, 250)
}

// These two names are written slightly differently in the original
// alphabetical table than in the ANNUAL_SYLLABUS messages.
const displayOverrides = {
  MARCH: {
    WEEK1: {
      en: 'Family and Family Interaction: (boys and girls respecting each other)',
      es: 'Familia e interacción familiar: (respeto entre niños y niñas)',
    },
  },
  DECEMBER: {
    WEEK4: {
      en: 'Ijoi / Injoi',
      es: 'Ijoi / Injoi',
    },
  },
}

const rows = computed(() => {
  const lang = locale.value === 'es' ? 'es' : 'en'
  const localeCode = lang === 'es' ? 'es' : 'en'

  const list = buildMonths(t, tm).flatMap((month) =>
    month.weeks.map((week) => {
      const number = Number(week.key.replace('WEEK', '')) || 1
      const override = displayOverrides[month.key]?.[week.key]

      return {
        key: `${month.key}-${week.key}`,
        name: override ? override[lang] : getWeekTopic(week),
        month: month.title,
        week: number,
        monthKey: month.key,
        weekData: week,
        monthMeta: {
          title: month.title,
          title1: month.title1,
          theme: month.theme,
          suggestedPointsLabel: month.suggestedPointsLabel,
          conversationStart: month.conversationStart,
        },
      }
    }),
  )

  return list.sort((a, b) =>
    a.name.localeCompare(b.name, localeCode, { sensitivity: 'base' }),
  )
})

const selectedKey = ref(null)

const selected = computed(() =>
  selectedKey.value ? rows.value.find((row) => row.key === selectedKey.value) || null : null,
)

const selectRow = (row) => {
  selectedKey.value = row.key
  scrollToTop()
}

const closeDetail = () => {
  selectedKey.value = null
}

const weekLabel = (weekNumber) =>
  t('ANNUAL_SYLLABUS.WEEK_LABEL', { week: weekNumber }) || `Week ${weekNumber}`

const detailTitle = (row) => `${weekLabel(row.week)}: ${row.name}`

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
.alpha-page__inner {
  max-width: 900px;
  margin: 0 auto;
}

.alpha-table-wrapper {
  overflow-x: auto;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
}

.alpha-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.alpha-table th {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  text-align: left;
  padding: 12px 16px;
  white-space: normal;
}

.alpha-table td {
  padding: 10px 16px;
  border-top: 1px solid #e5e7eb;
  line-height: 1.4;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.alpha-table tbody tr:nth-child(even) {
  background: #f8fafc;
}

.alpha-table tbody tr:hover {
  background: #eef4ff;
}

.alpha-row {
  cursor: pointer;
}

.alpha-row:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: -2px;
}

.alpha-table th:nth-child(1),
.alpha-table td:nth-child(1) {
  width: 56%;
}

.alpha-table th:nth-child(2),
.alpha-table td:nth-child(2) {
  width: 28%;
}

.alpha-table__week-head,
.alpha-table__week-cell {
  text-align: center;
  width: 16%;
}

@media (max-width: 768px) {
  .alpha-table th,
  .alpha-table td {
    padding: 8px 10px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .alpha-table th,
  .alpha-table td {
    padding: 6px 8px;
    font-size: 0.8rem;
    line-height: 1.3;
  }

  .alpha-table th {
    font-size: 0.72rem;
  }

  .alpha-table th:nth-child(1),
  .alpha-table td:nth-child(1) {
    width: 54%;
  }

  .alpha-table th:nth-child(2),
  .alpha-table td:nth-child(2) {
    width: 28%;
  }

  .alpha-table__week-head,
  .alpha-table__week-cell {
    width: 18%;
  }
}

.month-expansion {
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
  overflow: hidden;
}

.static-panel__header {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  padding: 10px 16px;
}

.static-panel__header--detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.static-panel__detail-text {
  flex: 1;
}

.static-panel__detail-title {
  line-height: 1.3;
}

.static-panel__caption {
  font-size: 0.8rem;
  font-weight: 400;
  line-height: 1.2;
  opacity: 0.9;
  margin-top: 2px;
}

.month-content {
  background: #fff;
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
</style>
