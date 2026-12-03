<template>
  <q-page class="q-pa-lg">

    <h2 class="text-h4 text-primary q-my-lg">
      {{ $t('TOPICS_TABLE_PAGE.TITLE') }}
    </h2>

    <div class="paginator__summary q-mb-sm">
      {{ $t('TOPICS_TABLE_PAGE.SHOWING', { from: showingFrom, to: showingTo, total: sortedRows.length }) }}
    </div>

    <div class="mobile-controls">
      <div class="mobile-controls__field">
        <label for="topics-sort-column">{{ $t('TOPICS_TABLE_PAGE.SORT_BY') }}</label>
        <select
          id="topics-sort-column"
          :value="sortState.key || ''"
          @change="onMobileSortChange"
        >
          <option value="">{{ $t('TOPICS_TABLE_PAGE.DEFAULT_ORDER') }}</option>
          <option v-for="column in columns" :key="column.key" :value="column.key">
            {{ $t(column.labelKey) }}
          </option>
        </select>
      </div>

      <q-btn
        dense
        outline
        color="primary"
        no-caps
        :icon="mobileDirectionIcon"
        :label="mobileDirectionLabel"
        :disable="!sortState.key"
        @click="toggleMobileDirection"
      />
    </div>

    <div class="topics-table-wrapper">
      <table class="topics-table">
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              :aria-sort="ariaSort(column.key)"
            >
              <button
                type="button"
                class="sort-button"
                :class="{ 'sort-button--numeric': column.numeric }"
                :aria-label="sortLabel(column)"
                @click="toggleSort(column.key)"
              >
                <span>{{ $t(column.labelKey) }}</span>
                <q-icon :name="sortIcon(column.key)" size="16px" class="sort-button__icon" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in visibleRows" :key="row.index">
            <td
              v-for="column in columns"
              :key="column.key"
              :class="{ 'topics-table__numeric': column.numeric }"
              :data-label="$t(column.labelKey)"
            >
              <span class="topics-table__value">{{ cellValue(row, column.key) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="paginator q-mt-md">
      <q-btn
        dense
        round
        flat
        color="primary"
        icon="first_page"
        :disabled="currentPage === 1"
        :aria-label="$t('TOPICS_TABLE_PAGE.FIRST')"
        @click="goToPage(1)"
      />
      <q-btn
        dense
        round
        flat
        color="primary"
        icon="chevron_left"
        :disabled="currentPage === 1"
        :aria-label="$t('TOPICS_TABLE_PAGE.PREVIOUS')"
        @click="goToPage(currentPage - 1)"
      />

      <template v-for="(item, index) in paginationItems" :key="typeof item === 'number' ? item : `gap-${index}`">
        <span v-if="typeof item !== 'number'" class="paginator__ellipsis">…</span>
        <q-btn
          v-else
          dense
          :flat="item !== currentPage"
          :color="item === currentPage ? 'primary' : 'grey-7'"
          :label="String(item)"
          :aria-label="$t('TOPICS_TABLE_PAGE.PAGE', { page: item })"
          class="paginator__page"
          @click="goToPage(item)"
        />
      </template>

      <q-btn
        dense
        round
        flat
        color="primary"
        icon="chevron_right"
        :disabled="currentPage === totalPages"
        :aria-label="$t('TOPICS_TABLE_PAGE.NEXT')"
        @click="goToPage(currentPage + 1)"
      />
      <q-btn
        dense
        round
        flat
        color="primary"
        icon="last_page"
        :disabled="currentPage === totalPages"
        :aria-label="$t('TOPICS_TABLE_PAGE.LAST')"
        @click="goToPage(totalPages)"
      />
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { topicsTableRows } from '../utils/topicsTable'

const { t, locale } = useI18n()
const pageSize = 10

const columns = [
  { key: 'topic', labelKey: 'TOPICS_TABLE_PAGE.TOPIC', numeric: false },
  { key: 'grade', labelKey: 'TOPICS_TABLE_PAGE.GRADE', numeric: true },
  { key: 'semester', labelKey: 'TOPICS_TABLE_PAGE.SEMESTER', numeric: true },
  { key: 'week', labelKey: 'TOPICS_TABLE_PAGE.WEEK', numeric: true },
]

const currentPage = ref(1)
const sortState = ref({ key: null, direction: null })
const currentLang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const sortedRows = computed(() => {
  const { key, direction } = sortState.value
  if (!key || !direction) return topicsTableRows

  const lang = currentLang.value
  const localeCode = lang === 'es' ? 'es' : 'en'

  return [...topicsTableRows].sort((a, b) => {
    let result

    if (key === 'topic') {
      result = a.topic[lang].localeCompare(b.topic[lang], localeCode, { sensitivity: 'base' })
    } else {
      result = Number(a[key]) - Number(b[key])
    }

    if (result !== 0) return direction === 'asc' ? result : -result
    return a.index - b.index
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(sortedRows.value.length / pageSize)))

const visibleRows = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return sortedRows.value.slice(start, start + pageSize)
})

const showingFrom = computed(() => (currentPage.value - 1) * pageSize + 1)
const showingTo = computed(() => Math.min(currentPage.value * pageSize, sortedRows.value.length))

const paginationItems = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const pages = new Set([1, total, current - 1, current, current + 1])

  if (current <= 4) {
    ;[2, 3, 4, 5].forEach((page) => pages.add(page))
  }

  if (current >= total - 3) {
    ;[total - 4, total - 3, total - 2, total - 1].forEach((page) => pages.add(page))
  }

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)

  const items = []
  let last = 0

  for (const page of sorted) {
    if (page - last > 1) items.push(`gap-${page}`)
    items.push(page)
    last = page
  }

  return items
})

const cellValue = (row, key) => (key === 'topic' ? row.topic[currentLang.value] : row[key])

const toggleSort = (key) => {
  if (sortState.value.key !== key) {
    sortState.value = { key, direction: 'asc' }
  } else if (sortState.value.direction === 'asc') {
    sortState.value = { key, direction: 'desc' }
  } else {
    sortState.value = { key: null, direction: null }
  }

  currentPage.value = 1
}

const sortIcon = (key) => {
  if (sortState.value.key !== key || !sortState.value.direction) return 'swap_vert'
  return sortState.value.direction === 'asc' ? 'arrow_upward' : 'arrow_downward'
}

const ariaSort = (key) => {
  if (sortState.value.key !== key || !sortState.value.direction) return 'none'
  return sortState.value.direction === 'asc' ? 'ascending' : 'descending'
}

const sortLabel = (column) => {
  const name = t(column.labelKey)
  const { key, direction } = sortState.value

  if (key === column.key && direction === 'asc') {
    return t('TOPICS_TABLE_PAGE.SORT_ASC', { column: name })
  }

  if (key === column.key && direction === 'desc') {
    return t('TOPICS_TABLE_PAGE.SORT_DESC', { column: name })
  }

  return t('TOPICS_TABLE_PAGE.SORT', { column: name })
}

const onMobileSortChange = (event) => {
  const key = event.target.value || null

  if (!key) {
    sortState.value = { key: null, direction: null }
  } else if (sortState.value.key !== key) {
    sortState.value = { key, direction: 'asc' }
  }

  currentPage.value = 1
}

const toggleMobileDirection = () => {
  if (!sortState.value.key) return

  sortState.value = {
    ...sortState.value,
    direction: sortState.value.direction === 'asc' ? 'desc' : 'asc',
  }
  currentPage.value = 1
}

const mobileDirectionIcon = computed(() =>
  sortState.value.direction === 'desc' ? 'arrow_downward' : 'arrow_upward',
)

const mobileDirectionLabel = computed(() =>
  sortState.value.direction === 'desc' ? t('TOPICS_TABLE_PAGE.DESCENDING') : t('TOPICS_TABLE_PAGE.ASCENDING'),
)

const goToPage = (page) => {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
}
</script>

<style scoped>
.mobile-controls {
  display: none;
}

.mobile-controls__field {
  flex: 1;
  min-width: 0;
}

.mobile-controls__field label {
  display: block;
  margin-bottom: 4px;
  color: #4b5563;
  font-size: 0.85rem;
}

.mobile-controls__field select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #fff;
  color: #1b1b50;
}

.topics-table-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  overflow-x: auto;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
}

.topics-table {
  width: 100%;
  min-width: 600px;
  border-collapse: collapse;
}

.topics-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 0;
  background-color: #3b82f6;
  color: #fff;
  white-space: nowrap;
}

.sort-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 12px 16px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.sort-button:hover {
  background: rgba(255, 255, 255, 0.12);
}

.sort-button--numeric {
  justify-content: center;
  text-align: center;
}

.sort-button__icon {
  opacity: 0.85;
}

.topics-table td {
  padding: 9px 16px;
  border-top: 1px solid #e5e7eb;
  line-height: 1.4;
}

.topics-table tbody tr:nth-child(even) {
  background: #f8fafc;
}

.topics-table tbody tr:hover {
  background: #eef4ff;
}

.topics-table__numeric {
  width: 120px;
  text-align: center;
}

.paginator {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.paginator__page {
  min-width: 36px;
}

.paginator__ellipsis {
  padding: 0 4px;
  color: #6b7280;
}

.paginator__summary {
  max-width: 1000px;
  margin: 0 auto;
  color: #4b5563;
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .mobile-controls {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    max-width: 1000px;
    margin: 0 auto 12px;
  }

  .topics-table-wrapper {
    overflow: visible;
    background: transparent;
    border: 0;
  }

  .topics-table,
  .topics-table tbody,
  .topics-table tr,
  .topics-table td {
    display: block;
    width: 100%;
  }

  .topics-table {
    min-width: 0;
  }

  .topics-table thead {
    display: none;
  }

  .topics-table tbody {
    display: grid;
    gap: 10px;
  }

  .topics-table tbody tr {
    padding: 8px 12px;
    background: #fff;
    border: 1px solid rgba(27, 27, 80, 0.12);
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .topics-table tbody tr:nth-child(even),
  .topics-table tbody tr:hover {
    background: #fff;
  }

  .topics-table td {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 0;
    border: 0;
    text-align: right;
  }

  .topics-table td::before {
    content: attr(data-label);
    flex: 0 0 auto;
    color: #3b82f6;
    font-weight: 600;
    text-align: left;
    white-space: nowrap;
  }

  .topics-table__value {
    flex: 1;
    word-break: break-word;
  }

  .topics-table__numeric {
    width: auto;
    text-align: right;
  }

  .paginator {
    gap: 4px;
  }

  .paginator__page {
    min-width: 32px;
  }

  .paginator__summary {
    padding: 0 8px;
    font-size: 0.85rem;
  }
}
</style>
