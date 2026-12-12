import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// テストごとに画面を片付けて、前のテストの表示が残らないようにする
afterEach(() => {
  cleanup()
})
