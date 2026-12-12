import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('サンプルが表示され、まとめの件数が合っている', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '転職活動タスク管理' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '株式会社サンプルテック' })).toBeInTheDocument()
    expect(screen.getAllByText('サンプル')).toHaveLength(5)

    const stats = screen.getByLabelText('転職活動のまとめ')
    expect(within(stats).getByText('今週やること')).toBeInTheDocument()
    // 今週やること3件・未完了4件・面接予定1件
    expect(stats.textContent).toContain('3件')
    expect(stats.textContent).toContain('4件')
    expect(stats.textContent).toContain('1件')
  })

  it('応募先を追加でき、必須項目が空だとエラーが出る', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: '＋ 応募先を追加' }))

    // 何も入れずに送信するとエラーになる
    await user.click(screen.getByRole('button', { name: '追加する' }))
    expect(screen.getByText('会社名を入力してください')).toBeInTheDocument()
    expect(screen.getByText('締切日を選んでください')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/会社名/), '株式会社テスト')
    fireEvent.change(screen.getByLabelText(/締切日/), {
      target: { value: '2027-01-15' },
    })
    await user.type(screen.getByLabelText('次にやること'), '応募書類を送る')
    await user.click(screen.getByRole('button', { name: '追加する' }))

    expect(screen.getByText('株式会社テストを追加しました')).toBeInTheDocument()
    expect(screen.getByText('株式会社テスト')).toBeInTheDocument()
  })

  it('検索とステータス絞り込みが使える', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('検索'), 'デザイン')
    expect(screen.getByText('サンプルデザイン株式会社')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: '株式会社サンプルテック' })).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('検索'))
    await user.selectOptions(screen.getByLabelText('ステータス'), '面接予定')
    expect(screen.getByRole('heading', { name: /応募先一覧/ })).toHaveTextContent('1件')
    expect(screen.getByText('サンプルデザイン株式会社')).toBeInTheDocument()
  })

  it('条件に合うものがないときは空の案内が出る', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('検索'), '存在しない会社')
    expect(screen.getByText('条件に合う応募先がありません')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '検索と絞り込みを消す' }))
    expect(screen.getByRole('heading', { name: '株式会社サンプルテック' })).toBeInTheDocument()
  })

  it('編集して次にやることを書き換えられる', async () => {
    const user = userEvent.setup()
    render(<App />)

    const card = screen.getByRole('heading', { name: '株式会社サンプルテック' }).closest('article')
    if (!card) throw new Error('カードが見つかりません')
    await user.click(within(card).getByRole('button', { name: '編集' }))

    const nextAction = screen.getByLabelText('次にやること')
    await user.clear(nextAction)
    await user.type(nextAction, '応募ボタンを押す')
    await user.click(screen.getByRole('button', { name: '変更を保存' }))

    expect(screen.getByText('応募ボタンを押す')).toBeInTheDocument()
  })

  it('削除は確認してから消え、再表示しても復活しない', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    const card = screen.getByRole('heading', { name: '株式会社サンプルテック' }).closest('article')
    if (!card) throw new Error('カードが見つかりません')
    await user.click(within(card).getByRole('button', { name: '削除' }))
    expect(screen.getByText('この応募先を削除しますか？')).toBeInTheDocument()
    await user.click(within(card).getByRole('button', { name: '削除する' }))

    expect(screen.queryByRole('heading', { name: '株式会社サンプルテック' })).not.toBeInTheDocument()

    unmount()
    render(<App />)
    expect(screen.queryByRole('heading', { name: '株式会社サンプルテック' })).not.toBeInTheDocument()
  })
})
