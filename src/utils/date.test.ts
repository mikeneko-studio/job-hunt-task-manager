import { describe, expect, it } from 'vitest'
import {
  addDaysFromToday,
  daysUntil,
  formatJapaneseDate,
  isValidDateOnly,
  urgencyLabel,
} from './date'

const today = new Date(2026, 11, 12) // 2026-12-12

describe('daysUntil', () => {
  it('今日なら0、明日なら1を返す', () => {
    expect(daysUntil('2026-12-12', today)).toBe(0)
    expect(daysUntil('2026-12-13', today)).toBe(1)
  })

  it('過ぎた日付は負の数を返す', () => {
    expect(daysUntil('2026-12-10', today)).toBe(-2)
  })

  it('月をまたいでも数えられる', () => {
    expect(daysUntil('2027-01-05', today)).toBe(24)
  })

  it('壊れた日付は null を返す', () => {
    expect(daysUntil('2026/12/12', today)).toBeNull()
    expect(daysUntil('', today)).toBeNull()
  })
})

describe('urgencyLabel', () => {
  it('期限切れ・今日まで・あと○日を言葉で返す', () => {
    expect(urgencyLabel('2026-12-10', today)).toBe('期限切れ（2日過ぎています）')
    expect(urgencyLabel('2026-12-12', today)).toBe('今日まで')
    expect(urgencyLabel('2026-12-13', today)).toBe('明日まで（あと1日）')
    expect(urgencyLabel('2026-12-19', today)).toBe('あと7日')
  })
})

describe('isValidDateOnly', () => {
  it('存在しない日付を弾く', () => {
    expect(isValidDateOnly('2026-02-31')).toBe(false)
    expect(isValidDateOnly('2026-13-01')).toBe(false)
    expect(isValidDateOnly('2026-12-12')).toBe(true)
  })
})

describe('formatJapaneseDate / addDaysFromToday', () => {
  it('日本語の日付に整える', () => {
    expect(formatJapaneseDate('2026-12-12')).toBe('2026年12月12日（土）')
  })

  it('今日から数えた日付を作る', () => {
    expect(addDaysFromToday(0, today)).toBe('2026-12-12')
    expect(addDaysFromToday(20, today)).toBe('2027-01-01')
  })
})
