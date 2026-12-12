import { useState, type FormEvent } from 'react'
import {
  PRIORITIES,
  STATUSES,
  type Application,
  type ApplicationInput,
  type Priority,
  type Status,
} from '../types'
import { isValidDateOnly } from '../utils/date'

interface ApplicationFormProps {
  /** 編集対象。新規追加のときは null */
  editing: Application | null
  onSubmit: (input: ApplicationInput) => void
  onCancel: () => void
}

interface FormErrors {
  company?: string
  deadline?: string
}

export function ApplicationForm({ editing, onSubmit, onCancel }: ApplicationFormProps) {
  const [company, setCompany] = useState(editing?.company ?? '')
  const [jobTitle, setJobTitle] = useState(editing?.jobTitle ?? '')
  const [deadline, setDeadline] = useState(editing?.deadline ?? '')
  const [priority, setPriority] = useState<Priority>(editing?.priority ?? '中')
  const [status, setStatus] = useState<Status>(editing?.status ?? '興味あり')
  const [nextAction, setNextAction] = useState(editing?.nextAction ?? '')
  const [memo, setMemo] = useState(editing?.memo ?? '')
  const [errors, setErrors] = useState<FormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!company.trim()) {
      nextErrors.company = '会社名を入力してください'
    }
    if (!deadline) {
      nextErrors.deadline = '締切日を選んでください'
    } else if (!isValidDateOnly(deadline)) {
      nextErrors.deadline = '締切日を正しく選んでください'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmit({
      company: company.trim(),
      jobTitle: jobTitle.trim(),
      deadline,
      priority,
      status,
      nextAction: nextAction.trim(),
      memo: memo.trim(),
    })
  }

  return (
    <section className="form-panel" aria-labelledby="form-heading">
      <h2 id="form-heading">{editing ? '応募先を編集' : '応募先を追加'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="company">
              会社名 <span className="required">必須</span>
            </label>
            <input
              id="company"
              type="text"
              value={company}
              autoComplete="organization"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? 'company-error' : undefined}
              onChange={(event) => setCompany(event.target.value)}
            />
            {errors.company && (
              <p id="company-error" className="error-message" role="alert">
                {errors.company}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="job-title">職種</label>
            <input
              id="job-title"
              type="text"
              value={jobTitle}
              placeholder="例：フロントエンドエンジニア"
              onChange={(event) => setJobTitle(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="deadline">
              締切日 <span className="required">必須</span>
            </label>
            <input
              id="deadline"
              type="date"
              value={deadline}
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={errors.deadline ? 'deadline-error' : undefined}
              onChange={(event) => setDeadline(event.target.value)}
            />
            {errors.deadline && (
              <p id="deadline-error" className="error-message" role="alert">
                {errors.deadline}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="priority">優先度</label>
            <select
              id="priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value as Priority)}
            >
              {PRIORITIES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="status">ステータス</label>
            <select
              id="status"
              value={status}
              onChange={(event) => setStatus(event.target.value as Status)}
            >
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="next-action">次にやること</label>
            <input
              id="next-action"
              type="text"
              value={nextAction}
              placeholder="例：職務経歴書を仕上げる"
              onChange={(event) => setNextAction(event.target.value)}
            />
          </div>

          <div className="field field-wide">
            <label htmlFor="memo">メモ</label>
            <textarea
              id="memo"
              value={memo}
              rows={3}
              placeholder="気になった点、面接で聞かれたことなど"
              onChange={(event) => setMemo(event.target.value)}
            />
          </div>
        </div>

        <div className="button-row form-actions">
          <button type="submit" className="button button-primary">
            {editing ? '変更を保存' : '追加する'}
          </button>
          <button type="button" className="button button-secondary" onClick={onCancel}>
            キャンセル
          </button>
        </div>
      </form>
    </section>
  )
}
