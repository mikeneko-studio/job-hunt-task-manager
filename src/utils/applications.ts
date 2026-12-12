import type { Application, Priority, SortOrder, StatusFilter } from '../types'
import { daysUntil } from './date'

const PRIORITY_ORDER: Record<Priority, number> = { 高: 0, 中: 1, 低: 2 }

/**
 * まだ自分が動く必要がある応募先かどうか。
 * 「結果待ち」は相手の返事を待つ段階なので、未完了には数えない。
 */
export function isActionable(application: Application): boolean {
  return application.status !== '結果待ち'
}

export function filterApplications(
  applications: Application[],
  query: string,
  statusFilter: StatusFilter,
): Application[] {
  const keyword = query.trim().toLowerCase()

  return applications.filter((application) => {
    if (statusFilter !== 'すべて' && application.status !== statusFilter) {
      return false
    }
    if (!keyword) return true

    const searchable = [application.company, application.jobTitle, application.nextAction]
    return searchable.some((text) => text.toLowerCase().includes(keyword))
  })
}

export function sortApplications(
  applications: Application[],
  sortOrder: SortOrder,
): Application[] {
  // 元の配列を書き換えないようコピーしてから並べ替える
  return [...applications].sort((a, b) => {
    if (sortOrder === 'priority') {
      const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (priorityDiff !== 0) return priorityDiff
    }
    // 締切が近い順。同日なら優先度が高い順
    const deadlineDiff = a.deadline.localeCompare(b.deadline)
    if (deadlineDiff !== 0) return deadlineDiff
    return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
  })
}

export interface ApplicationStats {
  /** 締切が今日から7日以内で、まだ動く必要がある件数（期限切れも含む） */
  dueThisWeek: number
  /** 結果待ちを除いた件数 */
  unfinished: number
  interviewScheduled: number
  /** まだ動く必要がある中で一番締切が近い応募先 */
  nearest: Application | null
}

export function getStats(
  applications: Application[],
  today: Date = new Date(),
): ApplicationStats {
  const actionable = applications.filter(isActionable)

  const dueThisWeek = actionable.filter((application) => {
    const days = daysUntil(application.deadline, today)
    return days !== null && days <= 7
  }).length

  const nearest =
    actionable.length > 0 ? sortApplications(actionable, 'deadline')[0] : null

  return {
    dueThisWeek,
    unfinished: actionable.length,
    interviewScheduled: applications.filter(
      (application) => application.status === '面接予定',
    ).length,
    nearest,
  }
}
