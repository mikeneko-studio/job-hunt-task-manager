import { createSampleApplications } from '../data/sampleApplications'
import type { Application } from '../types'

const APPLICATIONS_KEY = 'job-hunt-task-manager:applications:v1'
const SEEDED_KEY = 'job-hunt-task-manager:seeded:v1'

function isApplication(value: unknown): value is Application {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    typeof item.company === 'string' &&
    typeof item.deadline === 'string' &&
    typeof item.status === 'string' &&
    typeof item.priority === 'string'
  )
}

/**
 * 保存済みの応募先を読み込む。
 * 初回だけサンプルを入れ、削除したサンプルが復活しないよう
 * 「サンプルを入れた」印を別に保存する。
 */
export function loadApplications(storage: Storage = window.localStorage): Application[] {
  const saved = storage.getItem(APPLICATIONS_KEY)

  if (saved !== null) {
    try {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed.filter(isApplication)
    } catch {
      // 壊れたデータは空として扱い、画面が止まらないようにする
      return []
    }
    return []
  }

  if (storage.getItem(SEEDED_KEY) === 'true') {
    return []
  }

  const samples = createSampleApplications()
  saveApplications(samples, storage)
  storage.setItem(SEEDED_KEY, 'true')
  return samples
}

export function saveApplications(
  applications: Application[],
  storage: Storage = window.localStorage,
): void {
  storage.setItem(APPLICATIONS_KEY, JSON.stringify(applications))
  // 一度でも保存したら、空になってもサンプルを入れ直さない
  storage.setItem(SEEDED_KEY, 'true')
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
