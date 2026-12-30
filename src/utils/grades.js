import { topicsTableRows } from './topicsTableGrade.js'

const gradeRows = (grade) => topicsTableRows.filter((row) => row.grade === String(grade))

const maxWeek = (rows, semester) =>
  rows.reduce((max, row) => {
    if (String(row.semester) !== String(semester)) return max
    return Math.max(max, Number(row.week) || 0)
  }, 0)

export function getGradeWeekCounts(grade) {
  const rows = gradeRows(grade)
  return {
    1: maxWeek(rows, 1),
    2: maxWeek(rows, 2),
  }
}

export function getGradeTopic(grade, semester, week, lang) {
  const row = gradeRows(grade).find(
    (item) => String(item.semester) === String(semester) && String(item.week) === String(week),
  )

  if (row) return row.topic[lang] || row.topic.en
  return ''
}

export function getGradeWeeks(grade, semester) {
  const counts = getGradeWeekCounts(grade)
  const total = counts[semester] || 0

  return Array.from({ length: total }, (_, index) => index + 1)
}
