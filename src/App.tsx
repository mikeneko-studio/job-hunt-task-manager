import { useEffect, useMemo, useState } from 'react'
import { ApplicationCard } from './components/ApplicationCard'
import { ApplicationForm } from './components/ApplicationForm'
import { FilterBar } from './components/FilterBar'
import { StatsBar } from './components/StatsBar'
import type {
  Application,
  ApplicationInput,
  SortOrder,
  StatusFilter,
} from './types'
import {
  filterApplications,
  getStats,
  sortApplications,
} from './utils/applications'
import { createId, loadApplications, saveApplications } from './utils/storage'

export default function App() {
  const [applications, setApplications] = useState<Application[]>(() =>
    loadApplications(),
  )
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('すべて')
  const [sortOrder, setSortOrder] = useState<SortOrder>('deadline')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Application | null>(null)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    saveApplications(applications)
  }, [applications])

  const stats = useMemo(() => getStats(applications), [applications])
  const visibleApplications = useMemo(
    () =>
      sortApplications(
        filterApplications(applications, query, statusFilter),
        sortOrder,
      ),
    [applications, query, statusFilter, sortOrder],
  )

  function openAddForm() {
    setEditing(null)
    setFormOpen(true)
    setNotice('')
  }

  function openEditForm(application: Application) {
    setEditing(application)
    setFormOpen(true)
    setNotice('')
  }

  function closeForm() {
    setEditing(null)
    setFormOpen(false)
  }

  function handleSubmit(input: ApplicationInput) {
    const now = new Date().toISOString()

    if (editing) {
      setApplications((current) =>
        current.map((application) =>
          application.id === editing.id
            ? { ...application, ...input, updatedAt: now }
            : application,
        ),
      )
      setNotice(`${input.company}を保存しました`)
    } else {
      setApplications((current) => [
        ...current,
        {
          ...input,
          id: createId(),
          isSample: false,
          createdAt: now,
          updatedAt: now,
        },
      ])
      setNotice(`${input.company}を追加しました`)
    }

    closeForm()
  }

  function handleDelete(id: string) {
    const target = applications.find((application) => application.id === id)
    setApplications((current) =>
      current.filter((application) => application.id !== id),
    )
    if (editing?.id === id) closeForm()
    setNotice(target ? `${target.company}を削除しました` : '削除しました')
  }

  function clearFilters() {
    setQuery('')
    setStatusFilter('すべて')
  }

  const hasFilter = query.trim() !== '' || statusFilter !== 'すべて'

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>転職活動タスク管理</h1>
          <p className="page-description">
            応募先ごとに締切と「次にやること」をまとめて、やることを見失わないためのアプリです。
          </p>
        </div>
        <button
          type="button"
          className="button button-primary add-button"
          onClick={openAddForm}
        >
          ＋ 応募先を追加
        </button>
      </header>

      <main>
        <StatsBar stats={stats} />

        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}

        {formOpen && (
          <ApplicationForm
            // 編集対象が変わったらフォームの中身も作り直す
            key={editing?.id ?? 'new'}
            editing={editing}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        )}

        <FilterBar
          query={query}
          statusFilter={statusFilter}
          sortOrder={sortOrder}
          onQueryChange={setQuery}
          onStatusFilterChange={setStatusFilter}
          onSortOrderChange={setSortOrder}
        />

        <section aria-labelledby="list-heading">
          <h2 id="list-heading" className="list-heading">
            応募先一覧
            <span className="list-count">{visibleApplications.length}件</span>
          </h2>

          {applications.length === 0 ? (
            <div className="empty-state">
              <p className="empty-title">応募先はまだありません</p>
              <p>「応募先を追加」から、気になる会社を登録してみましょう。</p>
              <button
                type="button"
                className="button button-primary"
                onClick={openAddForm}
              >
                ＋ 応募先を追加
              </button>
            </div>
          ) : visibleApplications.length === 0 ? (
            <div className="empty-state">
              <p className="empty-title">条件に合う応募先がありません</p>
              <p>検索の言葉やステータスを変えてみてください。</p>
              {hasFilter && (
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={clearFilters}
                >
                  検索と絞り込みを消す
                </button>
              )}
            </div>
          ) : (
            <div className="card-grid">
              {visibleApplications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onEdit={openEditForm}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="page-footer">
          <p>
            最初に入っている会社はすべて架空のサンプルです。編集・削除して、自分の応募先に置き換えられます。入力した内容はこのブラウザに保存されます。
          </p>
        </footer>
      </main>
    </div>
  )
}
