<template>
  <q-page class="q-pa-lg">

    <div class="syllabus-full-page">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.ANNUAL_SYLLABUS') }}
      </h2>

      <section v-for="month in months" :key="month.key" class="month-section q-mb-xl">
        <h3 class="text-h4 text-primary q-mb-sm">{{ month.title }}</h3>
        <p class="text-h6 q-mb-md">{{ month.title1 }}</p>

        <q-card
          v-for="week in month.weeks"
          :key="week.key"
          flat
          bordered
          class="q-mb-md week-card"
        >
          <q-card-section>
            <div class="text-subtitle1 text-weight-bold text-primary q-mb-sm">
              {{ week.issue }}
            </div>

            <div v-if="week.definition">
              <div class="text-body2 text-weight-bold q-mb-xs">
                {{ $t('ANNUAL_SYLLABUS.JANUARY.DICTIONARY_DEFINITION') }}
              </div>
              <p class="text-body2 q-mb-md">{{ week.definition }}</p>
            </div>

            <div v-if="week.points.length">
              <div class="text-body2 text-weight-bold q-mb-xs">
                {{ $t('ANNUAL_SYLLABUS.JANUARY.SUGGESTED_POINTS') }}
              </div>
              <ul class="q-pl-md q-mb-none">
                <li v-for="(point, idx) in week.points" :key="idx" class="q-mb-xs">
                  <span class="text-body2">{{ point }}</span>
                  <div v-if="week.defs[idx]" class="text-caption text-grey-7">
                    {{ week.defs[idx] }}
                  </div>
                </li>
              </ul>
            </div>
          </q-card-section>
        </q-card>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const monthKeys = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
]

const getMonthWeeks = (monthKey) => {
  const raw = tm(`ANNUAL_SYLLABUS.${monthKey}`)
  if (!raw || typeof raw !== 'object') return []

  const result = []
  for (let i = 1; i <= 4; i++) {
    const wk = `WEEK${i}`
    const issue = raw[`${wk}_ISSUE`] || raw[wk] || `Week ${i}`
    const defKey = Object.keys(raw).find((k) => k.startsWith(`${wk}_DEFINITION`))
    const definition = defKey ? raw[defKey] : ''

    const points = []
    const defs = []
    let p = 1
    while (raw[`${wk}_POINT${p}`]) {
      points.push(raw[`${wk}_POINT${p}`])
      const defPKey = `${wk}_POINT${p}_DEF`
      defs.push(raw[defPKey] || '')
      p++
    }

    result.push({ key: wk, issue, definition, points, defs })
  }
  return result
}

const months = computed(() =>
  monthKeys.map((key) => ({
    key,
    title: t(`ANNUAL_SYLLABUS.${key}.TITLE`),
    title1: t(`ANNUAL_SYLLABUS.${key}.TITLE1`),
    weeks: getMonthWeeks(key),
  })),
)
</script>

<style scoped>
.syllabus-full-page {
  max-width: 1000px;
  margin: 0 auto;
}

.month-section {
  scroll-margin-top: 80px;
}

.week-card {
  border-radius: 10px;
}
</style>
