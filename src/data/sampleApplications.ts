import type { Application } from '../types'
import { addDaysFromToday } from '../utils/date'

/**
 * 初回表示用の架空のサンプル。
 * 実在する企業ではなく、締切は開いた日から数えた日付にしている。
 */
export function createSampleApplications(today: Date = new Date()): Application[] {
  const now = today.toISOString()
  const samples: Array<Omit<Application, 'id' | 'isSample' | 'createdAt' | 'updatedAt'>> = [
    {
      company: '株式会社サンプルテック',
      jobTitle: 'フロントエンドエンジニア',
      deadline: addDaysFromToday(2, today),
      priority: '高',
      status: '応募準備中',
      nextAction: '職務経歴書を仕上げて応募する',
      memo: 'Reactの経験を中心に書く',
    },
    {
      company: 'サンプルデザイン株式会社',
      jobTitle: 'Webデザイナー',
      deadline: addDaysFromToday(3, today),
      priority: '高',
      status: '面接予定',
      nextAction: '面接の自己紹介を練習する',
      memo: 'ポートフォリオを見せる準備をする',
    },
    {
      company: '株式会社サンプルシステムズ',
      jobTitle: 'Webエンジニア',
      deadline: addDaysFromToday(6, today),
      priority: '中',
      status: '興味あり',
      nextAction: '求人内容をもう一度読む',
      memo: 'TypeScriptを使う仕事',
    },
    {
      company: 'サンプルワークス株式会社',
      jobTitle: 'フロントエンドエンジニア',
      deadline: addDaysFromToday(10, today),
      priority: '中',
      status: '応募済み',
      nextAction: '書類選考の結果を確認する',
      memo: '',
    },
    {
      company: '株式会社サンプルラボ',
      jobTitle: 'Webアプリケーションエンジニア',
      deadline: addDaysFromToday(14, today),
      priority: '低',
      status: '結果待ち',
      nextAction: '結果の連絡を待つ',
      memo: '面接で聞かれたことをメモ済み',
    },
  ]

  return samples.map((sample, index) => ({
    ...sample,
    id: `sample-${index + 1}`,
    isSample: true,
    createdAt: now,
    updatedAt: now,
  }))
}
