<template>
  <q-page class="q-pa-lg">
    <div class="report-page">
      <!-- 1er año -->
      <q-card class="q-mb-xl">
        <q-card-section>
          <div class="text-h6 text-primary q-mb-md">
            {{ $t('MOTHES_WEEKLY_REPORT.TITLE1') }}
          </div>
          <p class="text-body1 q-mb-md">
            {{ $t('MOTHES_WEEKLY_REPORT.DESCRIPTION1') }}
          </p>
          <div class="report-table-container">
            <table class="report-table">
              <thead>
                <tr>
                  <th v-for="col in table1Columns" :key="col">{{ $t(col) }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    v-for="col in table1Columns"
                    :key="col"
                    :data-label="$t(col)"
                  >
                    &nbsp;
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </q-card-section>
      </q-card>

      <!-- 2.do año+ -->
      <q-card>
        <q-card-section>
          <div class="text-h6 text-primary q-mb-md">
            {{ $t('MOTHES_WEEKLY_REPORT.TITLE2') }}
          </div>
          <p class="text-body1 q-mb-md">
            {{ $t('MOTHES_WEEKLY_REPORT.DESCRIPTION2') }}
          </p>
          <div class="report-table-container">
            <table class="report-table">
              <thead>
                <tr>
                  <th v-for="col in table2Columns" :key="col">{{ $t(col) }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    v-for="col in table2Columns"
                    :key="col"
                    :data-label="$t(col)"
                  >
                    &nbsp;
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
const table1Columns = [
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE1',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE2',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE3',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE4',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE5',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE6',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE7',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE8',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE9',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE10',
  'MOTHES_WEEKLY_REPORT.TABLE1.VALUE11',
]

const table2Columns = [
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE1',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE2',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE3',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE4',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE5',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE6',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE7',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE8',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE9',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE10',
  'MOTHES_WEEKLY_REPORT.TABLE2.VALUE11',
]
</script>

<style scoped>
.report-page {
  max-width: 1200px;
  margin: 0 auto;
}

.report-table {
  border-collapse: collapse;
  width: 100%;
  margin: 0 auto;
  min-width: 900px;
}

.report-table th,
.report-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
  min-width: 100px;
}

.report-table th {
  background-color: #f3f4f6;
  font-weight: bold;
}

.report-table-container {
  overflow-x: auto;
  margin-top: 1rem;
}

@media (max-width: 700px) {
  .report-table-container {
    overflow: visible;
  }

  .report-table,
  .report-table thead,
  .report-table tbody,
  .report-table th,
  .report-table td,
  .report-table tr {
    display: block;
    width: 100%;
  }

  .report-table {
    min-width: 0;
    border: 0;
  }

  .report-table thead {
    display: none;
  }

  .report-table tbody tr {
    margin-bottom: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
  }

  .report-table td {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    min-width: 0;
    border: 0;
    border-bottom: 1px solid #eee;
    text-align: right;
    padding: 10px 12px;
  }

  .report-table td:last-child {
    border-bottom: 0;
  }

  .report-table td::before {
    content: attr(data-label);
    flex: 0 0 45%;
    font-weight: 600;
    color: #1b1b50;
    text-align: left;
  }
}
</style>
