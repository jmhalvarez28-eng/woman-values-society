<template>
  <q-page class="q-pa-lg">

    <h2 class="text-h4 text-primary q-my-lg text-center">
      {{ $t('GRADE_PAGE.TITLE', { grade: grade }) }}
    </h2>

    <div class="semester-selector" role="tablist">
      <button
        v-for="semester in [1, 2]"
        :key="semester"
        type="button"
        role="tab"
        :aria-selected="activeSemester === semester"
        :class="{ active: activeSemester === semester }"
        @click="activeSemester = semester"
      >
        {{ $t(semester === 1 ? 'GRADE_PAGE.SEMESTER_1' : 'GRADE_PAGE.SEMESTER_2') }}
      </button>
    </div>

    <div class="grade-table-wrapper">
      <table class="grade-table">
        <thead>
          <tr>
            <th>{{ $t('GRADE_PAGE.WEEK') }}</th>
            <th>{{ $t('GRADE_PAGE.TOPIC') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="week in weeks" :key="week">
            <td class="grade-table__week" :data-label="$t('GRADE_PAGE.WEEK')">
              <span class="grade-table__value">{{ week }}</span>
            </td>
            <td class="grade-table__topic" :data-label="$t('GRADE_PAGE.TOPIC')">
              <span class="grade-table__value">{{ topicFor(week) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { getGradeTopic, getGradeWeeks } from '../utils/grades'

const route = useRoute()
const { locale } = useI18n()

const grade = computed(() => String(route.params.grade || '1'))
const activeSemester = ref(1)
const currentLang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const weeks = computed(() => getGradeWeeks(grade.value, activeSemester.value))

const topicFor = (week) => getGradeTopic(grade.value, activeSemester.value, week, currentLang.value)

watch(grade, () => {
  activeSemester.value = 1
})
</script>

<style scoped>
.semester-selector {
  display: flex;
  gap: 8px;
  justify-content: center;
  max-width: 1000px;
  margin: 0 auto 16px;
  flex-wrap: nowrap;
}

.semester-selector button {
  flex: 1 1 0;
  max-width: 220px;
  min-width: 0;
  padding: 10px 16px;
  border: 1px solid rgba(27, 27, 80, 0.18);
  border-radius: 8px;
  background: #fff;
  color: #1b1b50;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.semester-selector button:hover {
  border-color: #3b82f6;
}

.semester-selector button.active {
  border-color: #3b82f6;
  background: #3b82f6;
  color: #fff;
}

.grade-table-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  overflow-x: auto;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
}

.grade-table {
  width: 100%;
  min-width: 480px;
  border-collapse: collapse;
}

.grade-table th {
  padding: 12px 16px;
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  text-align: left;
}

.grade-table th:first-child {
  width: 120px;
  text-align: center;
}

.grade-table td {
  padding: 10px 16px;
  border-top: 1px solid #e5e7eb;
  line-height: 1.4;
  vertical-align: top;
}

.grade-table__week {
  text-align: center;
  font-weight: 600;
  color: #1b1b50;
  white-space: nowrap;
}

.grade-table__topic .grade-table__value {
  display: block;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.grade-table tbody tr:nth-child(even) {
  background: #f8fafc;
}

@media (max-width: 700px) {
  .grade-table-wrapper {
    overflow: visible;
    background: transparent;
    border: 0;
  }

  .grade-table,
  .grade-table tbody,
  .grade-table tr,
  .grade-table td {
    display: block;
    width: 100%;
  }

  .grade-table {
    min-width: 0;
  }

  .grade-table thead {
    display: none;
  }

  .grade-table tbody {
    display: grid;
    gap: 10px;
  }

  .grade-table tbody tr {
    padding: 8px 12px;
    background: #fff;
    border: 1px solid rgba(27, 27, 80, 0.12);
    border-radius: 10px;
  }

  .grade-table tbody tr:nth-child(even) {
    background: #fff;
  }

  .grade-table td {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 0;
    border: 0;
    text-align: right;
  }

  .grade-table td::before {
    content: attr(data-label);
    flex: 0 0 auto;
    color: #3b82f6;
    font-weight: 600;
    text-align: left;
    white-space: nowrap;
  }

  .grade-table__value {
    flex: 1;
    min-width: 0;
    text-align: right;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .grade-table__week {
    text-align: right;
  }
}
</style>
