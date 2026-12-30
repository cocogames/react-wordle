import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { AlertProvider } from './context/AlertContext'
import { LocaleProvider } from './context/LocaleContext'

const renderApp = () =>
  render(
    <LocaleProvider>
      <AlertProvider>
        <App />
      </AlertProvider>
    </LocaleProvider>
  )

beforeEach(() => {
  localStorage.clear()
  document.documentElement.lang = 'en'
  document.head.innerHTML = `
    <meta name="description" content="" />
    <meta property="og:title" content="" />
    <meta name="twitter:title" content="" />
  `
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // deprecated
      removeListener: vi.fn(), // deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})

test('renders the English app', () => {
  renderApp()
  expect(screen.getByText('Reactle')).toBeInTheDocument()
  expect(screen.getByRole('grid')).toBeInTheDocument()
})

test('switches, persists, and synchronizes Chinese metadata', () => {
  const { unmount } = renderApp()
  fireEvent.click(screen.getByRole('button', { name: 'Switch to Chinese' }))

  expect(screen.getByText('字谜工作台')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '提交猜测' })).toBeInTheDocument()
  expect(document.documentElement.lang).toBe('zh-CN')
  expect(document.title).toBe('字谜工作台 – 每日英文单词谜题')
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
    'content',
    expect.stringContaining('每日更新英文五字母单词谜题')
  )
  expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute(
    'content',
    '字谜工作台 – 每日英文单词谜题'
  )
  expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    '字谜工作台 – 每日英文单词谜题'
  )
  expect(localStorage.getItem('locale')).toBe('zh')

  unmount()
  renderApp()
  expect(screen.getByText('字谜工作台')).toBeInTheDocument()
})
