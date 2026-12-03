<template>
  <q-page class="q-pa-lg">

    <h2 class="text-h4 text-primary q-my-lg text-center">
      {{ $t('MENU.ALPHABETICAL_WEEKLY_TOPIC') }}
    </h2>

    <div class="alpha-table-wrapper">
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
          <tr v-for="row in rows" :key="row.key">
            <td>{{ row.name }}</td>
            <td>{{ row.month }}</td>
            <td class="alpha-table__week-cell">{{ row.week }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { buildMonths, getWeekTopic } from '../utils/annualSyllabus'

const { t, tm, locale } = useI18n()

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
      }
    }),
  )

  return list.sort((a, b) =>
    a.name.localeCompare(b.name, localeCode, { sensitivity: 'base' }),
  )
})
</script>

<style scoped>
.alpha-table-wrapper {
  max-width: 900px;
  margin: 0 auto;
  overflow-x: auto;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
}

.alpha-table {
  width: 100%;
  border-collapse: collapse;
}

.alpha-table th {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  text-align: left;
  padding: 12px 16px;
  white-space: nowrap;
}

.alpha-table td {
  padding: 10px 16px;
  border-top: 1px solid #e5e7eb;
  line-height: 1.4;
}

.alpha-table tbody tr:nth-child(even) {
  background: #f8fafc;
}

.alpha-table tbody tr:hover {
  background: #eef4ff;
}

.alpha-table__week-head,
.alpha-table__week-cell {
  text-align: center;
  width: 90px;
}
</style>
