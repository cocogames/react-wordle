// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Node 26 exposes an uninitialized localStorage global; use jsdom's Storage.
const jsdomWindow = (globalThis as unknown as { jsdom: { window: Window } })
  .jsdom.window
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: jsdomWindow.localStorage,
})
