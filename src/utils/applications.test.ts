import { describe, expect, it } from 'vitest'
import type { Application } from '../types'
import { filterApplications, getStats, sortApplications } from './applications'

function makeApplication(overrides: Partial<Application>): Application {
  return {
    id: 'id-1',
    company: '株式会社サンプルテック',
    jobTitle: 'フロントエンドエンジニア',
    deadline: '2026-12-20',
    priority: '中',
    status: '応募準備中',
    nextAction: '職務経歴書を仕上げる',
    memo: '',
    isSample: true,
    createdAt: '2026-12-12T00:00:00.000Z',
    updatedAt: '2026-12-12T00:00:00.000Z',
    ...overrides,
  }
}

const today = new Date(2026, 11, 12) // 2026-12-12

describe('filterApplications', () => {
  const applications = [
    makeApplication({ id: '1', company: '株式会社サンプルテック', status: '応募準備中' }),
    makeApplication({
      id: '2',
      company: 'サンプルデザイン株式会社',
      jobTitle: 'Webデザイナー',
      nextAction: '面接の練習をする',
      status: '面接予定',
    }),
  ]

  it('会社名・職種・次にやることで検索できる', () => {
    expect(filterApplications(applications, 'デザイン', 'すべて')).toHaveLength(1)
    expect(filterApplications(applications, 'Webデザイナー', 'すべて')[0].id).toBe('2')
    expect(filterApplications(applications, '職務経歴書', 'すべて')[0].id).toBe('1')
  })

  it('ステータスで絞り込める', () => {
    expect(filterApplications(applications, '', '面接予定')).toHaveLength(1)
    expect(filterApplications(applications, '', '結果待ち')).toHaveLength(0)
  })

  it('検索とステータスを組み合わせられる', () => {
    expect(filterApplications(applications, 'サンプル', '応募準備中')).toHaveLength(1)
    expect(filterApplications(applications, 'サンプル', '結果待ち')).toHaveLength(0)
  })
})

describe('sortApplications', () => {
  const applications = [
    makeApplication({ id: 'late-high', deadline: '2026-12-25', priority: '高' }),
    makeApplication({ id: 'soon-low', deadline: '2026-12-14', priority: '低' }),
    makeApplication({ id: 'soon-high', deadline: '2026-12-14', priority: '高' }),
  ]

  it('締切が近い順に並び、同日なら優先度が高い順になる', () => {
    const sorted = sortApplications(applications, 'deadline')
    expect(sorted.map((a) => a.id)).toEqual(['soon-high', 'soon-low', 'late-high'])
  })

  it('優先度が高い順に並び、同順位なら締切が近い順になる', () => {
    const sorted = sortApplications(applications, 'priority')
    expect(sorted.map((a) => a.id)).toEqual(['soon-high', 'late-high', 'soon-low'])
  })

  it('元の配列を書き換えない', () => {
    const original = [...applications]
    sortApplications(applications, 'priority')
    expect(applications).toEqual(original)
  })
})

describe('getStats', () => {
  it('今週やること・未完了・面接予定・一番近い締切を数える', () => {
    const applications = [
      makeApplication({ id: '1', deadline: '2026-12-14', status: '応募準備中' }),
      makeApplication({ id: '2', deadline: '2026-12-19', status: '面接予定' }),
      makeApplication({ id: '3', deadline: '2026-12-25', status: '興味あり' }),
      makeApplication({ id: '4', deadline: '2026-12-13', status: '結果待ち' }),
      makeApplication({ id: '5', deadline: '2026-12-10', status: '応募済み' }),
    ]

    const stats = getStats(applications, today)

    // 7日以内かつ結果待ち以外：id 1, 2, 5（期限切れも含む）
    expect(stats.dueThisWeek).toBe(3)
    // 結果待ちを除く
    expect(stats.unfinished).toBe(4)
    expect(stats.interviewScheduled).toBe(1)
    // 一番締切が近いのは期限切れの id 5
    expect(stats.nearest?.id).toBe('5')
  })

  it('応募先がなければ0件で、一番近い締切はない', () => {
    const stats = getStats([], today)
    expect(stats).toEqual({
      dueThisWeek: 0,
      unfinished: 0,
      interviewScheduled: 0,
      nearest: null,
    })
  })
})
