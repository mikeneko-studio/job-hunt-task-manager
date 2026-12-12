import { useState } from 'react'
import type { Application } from '../types'
import { daysUntil, formatJapaneseDate, urgencyLabel } from '../utils/date'

interface ApplicationCardProps {
  application: Application
  onEdit: (application: Application) => void
  onDelete: (id: string) => void
}

function urgencyClass(application: Application): string {
  if (application.status === '結果待ち') return 'urgency urgency-waiting'
  const days = daysUntil(application.deadline)
  if (days === null) return 'urgency'
  if (days < 0) return 'urgency urgency-overdue'
  if (days <= 3) return 'urgency urgency-soon'
  if (days <= 7) return 'urgency urgency-week'
  return 'urgency'
}

export function ApplicationCard({ application, onEdit, onDelete }: ApplicationCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  return (
    <article className="application-card">
      <header className="card-header">
        <div>
          <h3 className="company-name">{application.company}</h3>
          {application.jobTitle && <p className="job-title">{application.jobTitle}</p>}
        </div>
        {application.isSample && <span className="sample-badge">サンプル</span>}
      </header>

      <div className="chip-row" aria-label="ステータスと優先度">
        <span className="chip chip-status">{application.status}</span>
        <span className={`chip chip-priority-${application.priority}`}>
          優先度：{application.priority}
        </span>
      </div>

      <dl className="card-details">
        <div>
          <dt>締切</dt>
          <dd>
            {formatJapaneseDate(application.deadline)}{' '}
            <span className={urgencyClass(application)}>
              {urgencyLabel(application.deadline)}
            </span>
          </dd>
        </div>
        {application.nextAction && (
          <div>
            <dt>次にやること</dt>
            <dd>{application.nextAction}</dd>
          </div>
        )}
        {application.memo && (
          <div>
            <dt>メモ</dt>
            <dd>{application.memo}</dd>
          </div>
        )}
      </dl>

      {confirmingDelete ? (
        <div className="delete-confirm" role="group" aria-label="削除の確認">
          <p>この応募先を削除しますか？</p>
          <div className="button-row">
            <button
              type="button"
              className="button button-danger"
              onClick={() => onDelete(application.id)}
            >
              削除する
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => setConfirmingDelete(false)}
            >
              やめる
            </button>
          </div>
        </div>
      ) : (
        <div className="button-row card-actions">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => onEdit(application)}
          >
            編集
          </button>
          <button
            type="button"
            className="button button-ghost-danger"
            onClick={() => setConfirmingDelete(true)}
          >
            削除
          </button>
        </div>
      )}
    </article>
  )
}
