import { topicsTableRows } from './topicsTable.js'

// Exact table content from:
// - D:\Trabajo\SitioWeb\Paginas Sitio Original\Grados\1-1.htm (Semester 1)
// - D:\Trabajo\SitioWeb\Paginas Sitio Original\Grados\1-2.htm (Semester 2)
const grade1Tables = {
  1: [
    [1, 'GRADES.GRADE_1.SEMESTER_1.WEEK_1_TOPIC'],
    [2, 'GRADES.GRADE_1.SEMESTER_1.WEEK_2_TOPIC'],
    [3, 'GRADES.GRADE_1.SEMESTER_1.WEEK_3_TOPIC'],
    [4, 'GRADES.GRADE_1.SEMESTER_1.WEEK_4_TOPIC'],
    [5, 'GRADES.GRADE_1.SEMESTER_1.WEEK_5_TOPIC'],
    [6, 'GRADES.GRADE_1.SEMESTER_1.WEEK_6_TOPIC'],
    [7, 'GRADES.GRADE_1.SEMESTER_1.WEEK_7_TOPIC'],
    [8, 'GRADES.GRADE_1.SEMESTER_1.WEEK_8_TOPIC'],
    [9, 'GRADES.GRADE_1.SEMESTER_1.WEEK_9_TOPIC'],
    [10, 'GRADES.GRADE_1.SEMESTER_1.WEEK_10_TOPIC'],
    [11, 'GRADES.GRADE_1.SEMESTER_1.WEEK_11_TOPIC'],
    [12, 'GRADES.GRADE_1.SEMESTER_1.WEEK_12_TOPIC'],
    [13, 'GRADES.GRADE_1.SEMESTER_1.WEEK_13_TOPIC'],
    [14, 'GRADES.GRADE_1.SEMESTER_1.WEEK_14_TOPIC'],
    [15, 'GRADES.GRADE_1.SEMESTER_1.WEEK_15_TOPIC'],
    [16, 'GRADES.GRADE_1.SEMESTER_1.WEEK_16_TOPIC'],
    [17, 'GRADES.GRADE_1.SEMESTER_1.WEEK_17_TOPIC'],
    [18, 'GRADES.GRADE_1.SEMESTER_1.WEEK_18_TOPIC'],
    [19, 'GRADES.GRADE_1.SEMESTER_1.WEEK_19_TOPIC'],
    [20, 'GRADES.GRADE_1.SEMESTER_1.WEEK_20_TOPIC'],
  ],
  2: [
    [1, 'GRADES.GRADE_1.SEMESTER_2.WEEK_1_TOPIC'],
    [2, 'GRADES.GRADE_1.SEMESTER_2.WEEK_2_TOPIC'],
    [3, 'GRADES.GRADE_1.SEMESTER_2.WEEK_3_TOPIC'],
    [4, 'GRADES.GRADE_1.SEMESTER_2.WEEK_4_TOPIC'],
    [5, 'GRADES.GRADE_1.SEMESTER_2.WEEK_5_TOPIC'],
    [6, 'GRADES.GRADE_1.SEMESTER_2.WEEK_6_TOPIC'],
    [7, 'GRADES.GRADE_1.SEMESTER_2.WEEK_7_TOPIC'],
    [8, 'GRADES.GRADE_1.SEMESTER_2.WEEK_8_TOPIC'],
    [9, 'GRADES.GRADE_1.SEMESTER_2.WEEK_9_TOPIC'],
    [10, 'GRADES.GRADE_1.SEMESTER_2.WEEK_10_TOPIC'],
    [11, 'GRADES.GRADE_1.SEMESTER_2.WEEK_11_TOPIC'],
    [12, 'GRADES.GRADE_1.SEMESTER_2.WEEK_12_TOPIC'],
    [13, 'GRADES.GRADE_1.SEMESTER_2.WEEK_13_TOPIC'],
    [14, 'GRADES.GRADE_1.SEMESTER_2.WEEK_14_TOPIC'],
    [15, 'GRADES.GRADE_1.SEMESTER_2.WEEK_15_TOPIC'],
    [16, 'GRADES.GRADE_1.SEMESTER_2.WEEK_16_TOPIC'],
    [17, 'GRADES.GRADE_1.SEMESTER_2.WEEK_17_TOPIC'],
    [18, 'GRADES.GRADE_1.SEMESTER_2.WEEK_18_TOPIC'],
  ],
}

const gradeRows = (grade) => topicsTableRows.filter((row) => row.grade === String(grade))

const maxWeek = (rows, semester) =>
  rows.reduce((max, row) => {
    if (String(row.semester) !== String(semester)) return max
    return Math.max(max, Number(row.week) || 0)
  }, 0)

export function getGradeWeekCounts(grade) {
  if (String(grade) === '1') {
    return { 1: grade1Tables[1].length, 2: grade1Tables[2].length }
  }

  const rows = gradeRows(grade)
  return {
    1: maxWeek(rows, 1),
    2: maxWeek(rows, 2),
  }
}

export function getGradeTopic(grade, semester, week, lang) {
  if (String(grade) === '1') {
    const row = grade1Tables[semester]?.find(([weekNumber]) => weekNumber === Number(week))
    return row ? row[1] : `GRADES.GRADE_1.SEMESTER_${semester}.WEEK_${week}_TOPIC`
  }

  const row = gradeRows(grade).find(
    (item) => String(item.semester) === String(semester) && String(item.week) === String(week),
  )

  if (row) return row.topic[lang] || row.topic.en
  return `GRADES.GRADE_${grade}.SEMESTER_${semester}.WEEK_${week}_TOPIC`
}

export function getGradeWeeks(grade, semester) {
  if (String(grade) === '1') {
    return (grade1Tables[semester] || []).map(([weekNumber]) => weekNumber)
  }

  const counts = getGradeWeekCounts(grade)
  const total = counts[semester] || 0

  return Array.from({ length: total }, (_, index) => index + 1)
}
