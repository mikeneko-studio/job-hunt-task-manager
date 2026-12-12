const DAY_MS = 24 * 60 * 60 * 1000

/** YYYY-MM-DD を、タイムゾーンでずれないようローカル日付として読む */
export function parseDateOnly(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null

  const [, year, month, day] = match
  const date = new Date(Number(year), Number(month) - 1, Number(day))

  // 2026-02-31 のような存在しない日付を弾く
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return null
  }

  return date
}

export function isValidDateOnly(value: string): boolean {
  return parseDateOnly(value) !== null
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** 今日から締切まで何日あるか。過ぎていれば負の数になる */
export function daysUntil(deadline: string, today: Date = new Date()): number | null {
  const target = parseDateOnly(deadline)
  if (!target) return null
  return Math.round((startOfDay(target).getTime() - startOfDay(today).getTime()) / DAY_MS)
}

/** 締切までの日数を、ひと目で分かる言葉にする */
export function urgencyLabel(deadline: string, today: Date = new Date()): string {
  const days = daysUntil(deadline, today)
  if (days === null) return '日付を確認してください'
  if (days < 0) return `期限切れ（${Math.abs(days)}日過ぎています）`
  if (days === 0) return '今日まで'
  if (days === 1) return '明日まで（あと1日）'
  return `あと${days}日`
}

export function formatJapaneseDate(value: string): string {
  const date = parseDateOnly(value)
  if (!date) return value
  const weekdays = ['日', '月', '火', '水', '木', '金', '土']
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日（${weekdays[date.getDay()]}）`
}

/** 今日から days 日後の日付を YYYY-MM-DD で返す（サンプルデータ用） */
export function addDaysFromToday(days: number, today: Date = new Date()): string {
  const date = startOfDay(today)
  date.setDate(date.getDate() + days)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
