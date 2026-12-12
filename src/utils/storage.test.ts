import { beforeEach, describe, expect, it } from 'vitest'
import { loadApplications, saveApplications } from './storage'

describe('storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('初回だけサンプルが入り、すべてサンプルと分かる', () => {
    const applications = loadApplications()
    expect(applications).toHaveLength(5)
    expect(applications.every((a) => a.isSample)).toBe(true)
    expect(applications.every((a) => a.company.includes('サンプル'))).toBe(true)
  })

  it('全部削除してもサンプルは復活しない', () => {
    loadApplications()
    saveApplications([])
    expect(loadApplications()).toEqual([])
  })

  it('保存した内容を読み直せる', () => {
    const applications = loadApplications()
    const edited = applications.map((a, index) =>
      index === 0 ? { ...a, company: '株式会社テスト' } : a,
    )
    saveApplications(edited)
    expect(loadApplications()[0].company).toBe('株式会社テスト')
  })
})
