export const STATUSES = [
  '興味あり',
  '応募準備中',
  '応募済み',
  '面接予定',
  '結果待ち',
] as const

export type Status = (typeof STATUSES)[number]

export const PRIORITIES = ['高', '中', '低'] as const

export type Priority = (typeof PRIORITIES)[number]

export interface Application {
  id: string
  company: string
  jobTitle: string
  /** 締切日。YYYY-MM-DD 形式で保存する */
  deadline: string
  priority: Priority
  status: Status
  nextAction: string
  memo: string
  /** 架空のサンプルデータかどうか */
  isSample: boolean
  createdAt: string
  updatedAt: string
}

/** フォームで入力する項目（idや日時は保存時に付ける） */
export type ApplicationInput = Pick<
  Application,
  'company' | 'jobTitle' | 'deadline' | 'priority' | 'status' | 'nextAction' | 'memo'
>

export type SortOrder = 'deadline' | 'priority'

export type StatusFilter = Status | 'すべて'
