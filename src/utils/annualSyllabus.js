// Shared parser for the ANNUAL_SYLLABUS i18n messages.
// Used by AnnualSyllabus.vue and topic-of-the-week.vue so both pages
// display exactly the same information.

export const monthKeys = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
]

const definitionMaps = {
  JANUARY: {
    1: [{ key: 'DEFINITION', labelKey: 'DICTIONARY_DEFINITION' }],
    2: [{ key: 'DEFINITION1', labelKey: 'DICTIONARY_DEFINITION' }],
    3: [{ key: 'DEFINITION2', labelKey: 'DICTIONARY_DEFINITION' }],
    4: [{ key: 'DEFINITION3', labelKey: 'DICTIONARY_DEFINITION' }],
  },
  MARCH: {
    1: [{ key: 'DEFINITION1', labelKey: 'DICTIONARY_DEFINITION' }],
    2: [
      { key: 'DEFINITION2', labelKey: 'DICTIONARY_DEFINITION1' },
      { key: 'DEFINITION3', labelKey: 'DICTIONARY_DEFINITION2' },
    ],
    3: [
      { key: 'DEFINITION4', labelKey: 'DICTIONARY_DEFINITION3' },
      { key: 'DEFINITION5', labelKey: 'DICTIONARY_DEFINITION4' },
    ],
    4: [{ key: 'DEFINITION6', labelKey: 'DICTIONARY_DEFINITION' }],
  },
}

const getDefinitions = (monthKey, raw, weekNumber) => {
  const perWeekKey = `WEEK${weekNumber}_DEFINITION`
  if (raw[perWeekKey]) {
    return [
      {
        label: raw.DICTIONARY_DEFINITION || '',
        text: raw[perWeekKey],
      },
    ]
  }

  const sources =
    definitionMaps[monthKey]?.[weekNumber] ||
    (() => {
      const key =
        weekNumber === 1
          ? raw.DEFINITION
            ? 'DEFINITION'
            : 'DEFINITION1'
          : `DEFINITION${weekNumber}`
      return raw[key] ? [{ key, labelKey: 'DICTIONARY_DEFINITION' }] : []
    })()

  return sources
    .filter((source) => raw[source.key])
    .map((source) => ({
      label:
        raw[source.labelKey] ||
        raw.DICTIONARY_DEFINITION ||
        '',
      text: raw[source.key],
    }))
}

const getWeekItems = (raw, weekNumber) => {
  const prefix = `WEEK${weekNumber}_POINT`

  return Object.keys(raw)
    .filter((key) => key.startsWith(prefix))
    .map((key) => {
      // Possible suffixes after "WEEKn_POINT":
      //   "1"                     -> talking point
      //   "1_SUBSECTION2"         -> subsection of a talking point
      //   "1_DEF"                 -> mother note for a talking point
      //   "1_SUBSECTION2_DEF"     -> mother note for a subsection
      const suffix = key.slice(prefix.length)

      if (/^\d+$/.test(suffix)) {
        return { type: 'point', text: raw[key] }
      }
      if (/^\d+_SUBSECTION\d+$/.test(suffix)) {
        return { type: 'sub', text: raw[key] }
      }
      if (/^\d+(_SUBSECTION\d+)?_DEF$/.test(suffix)) {
        return { type: 'def', text: raw[key] }
      }
      return null
    })
    .filter((item) => item && item.text)
}

export const getMonthWeeks = (monthKey, tm) => {
  const raw = tm(`ANNUAL_SYLLABUS.${monthKey}`)
  if (!raw || typeof raw !== 'object') return []

  const result = []
  for (let i = 1; i <= 4; i++) {
    const wk = `WEEK${i}`
    const weekValue = raw[wk] || ''
    const weekIssue = raw[`${wk}_ISSUE`] || raw[`ISSUE${i}`] || ''

    // A bare "Week N" has no topic, so combine it with the issue text.
    const isBareWeek = new RegExp(`^(Week|Semana) ${i}$`).test(weekValue)
    const issue = isBareWeek
      ? weekIssue || weekValue || `Week ${i}`
      : weekValue || weekIssue || `Week ${i}`

    result.push({
      key: wk,
      issue,
      definitions: getDefinitions(monthKey, raw, i),
      items: getWeekItems(raw, i),
    })
  }
  return result
}

// Remove the "Week N:" / "Semana N:" prefix that is stored in the i18n value.
export const getWeekTopic = (week) => {
  const number = Number(String(week?.key || '').replace('WEEK', '')) || 1
  const text = String(week?.issue || '').trim()
  const prefix = new RegExp(`^(?:Week|Semana)\\s*${number}\\s*:?\\s*`, 'i')
  return text.replace(prefix, '').trim() || `Week ${number}`
}

export const buildMonths = (t, tm) =>
  monthKeys.map((key) => {
    const raw = tm(`ANNUAL_SYLLABUS.${key}`) || {}

    return {
      key,
      title: t(`ANNUAL_SYLLABUS.${key}.TITLE`),
      title1: t(`ANNUAL_SYLLABUS.${key}.TITLE1`),
      theme: raw.THEME || '',
      suggestedPointsLabel:
        raw.SUGGESTED_POINTS || t('ANNUAL_SYLLABUS.SUGGESTED_POINTS'),
      conversationStart:
        raw.CONVERSATION_START ||
        raw.CONVERSATION_STARTS ||
        'Family conversation starts',
      weeks: getMonthWeeks(key, tm),
    }
  })
