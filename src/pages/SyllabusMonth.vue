<template>
  <q-page class="q-pa-lg">

    <div v-if="monthFound" class="syllabus-month-page">
      <h2 class="text-h4 text-primary q-my-lg">{{ monthTitle1 }}</h2>

      <q-expansion-item
        v-for="week in weeks"
        :key="week.key"
        :label="week.issue"
        header-style="background-color: #f5f9ff; color: #1b1b50;"
        class="q-my-sm"
      >
        <div class="q-pa-md">
          <div class="text-subtitle1 font-bold q-mb-sm">
            {{ $t('ANNUAL_SYLLABUS.DICTIONARY_DEFINITION') }}
          </div>
          <p class="text-body1 q-mb-md">{{ week.definition }}</p>

          <div class="text-subtitle1 font-bold q-mb-sm">
            {{ $t('ANNUAL_SYLLABUS.SUGGESTED_POINTS') }}
          </div>

          <div v-for="(point, pIdx) in week.points" :key="pIdx" class="q-mb-sm">
            <div class="text-body1">{{ point }}</div>
            <div
              v-if="week.defs[pIdx]"
              class="text-caption text-grey-7 q-ml-md"
            >
              {{ week.defs[pIdx] }}
            </div>
          </div>
        </div>
      </q-expansion-item>
    </div>

    <div v-else class="text-negative q-ma-lg">
      {{ $t('MENU.ERROR') }}
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const route = useRoute()

const monthKey = computed(() => route.params.month)

// Obtener los mensajes crudos del mes actual
const monthMessages = computed(() => {
  const prefix = `ANNUAL_SYLLABUS.${monthKey.value}`
  const raw = tm(prefix)
  return raw
})

const monthFound = computed(() => {
  const raw = monthMessages.value
  return raw && typeof raw === 'object' && raw.TITLE !== undefined
})

const monthTitle1 = computed(() => {
  if (!monthFound.value) return ''
  return t(`ANNUAL_SYLLABUS.${monthKey.value}.TITLE1`)
})

const weeks = computed(() => {
  if (!monthFound.value) return []

  const raw = monthMessages.value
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
})
</script>

<style scoped>
.syllabus-month-page {
  max-width: 900px;
  margin: 0 auto;
}
</style>
