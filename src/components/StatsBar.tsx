import type { ApplicationStats } from '../utils/applications'
import { formatJapaneseDate, urgencyLabel } from '../utils/date'

interface StatsBarProps {
  stats: ApplicationStats
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <section className="stats" aria-label="転職活動のまとめ">
      <div className="stat-card">
        <p className="stat-label">今週やること</p>
        <p className="stat-value">
          {stats.dueThisWeek}
          <span className="stat-unit">件</span>
        </p>
        <p className="stat-note">締切が7日以内</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">未完了</p>
        <p className="stat-value">
          {stats.unfinished}
          <span className="stat-unit">件</span>
        </p>
        <p className="stat-note">結果待ちを除く</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">面接予定</p>
        <p className="stat-value">
          {stats.interviewScheduled}
          <span className="stat-unit">件</span>
        </p>
        <p className="stat-note">準備を忘れずに</p>
      </div>
      <div className="stat-card stat-card-wide">
        <p className="stat-label">一番近い締切</p>
        {stats.nearest ? (
          <>
            <p className="stat-nearest-company">{stats.nearest.company}</p>
            <p className="stat-note">
              {formatJapaneseDate(stats.nearest.deadline)}・
              {urgencyLabel(stats.nearest.deadline)}
            </p>
          </>
        ) : (
          <p className="stat-note">今のところありません</p>
        )}
      </div>
    </section>
  )
}
