import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { AlertProvider } from './context/AlertContext'
import { LocaleProvider } from './context/LocaleContext'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

if (import.meta.env.PROD) {
  const googleMeasurementId = import.meta.env.VITE_GOOGLE_MEASUREMENT_ID
  if (googleMeasurementId) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      googleMeasurementId
    )}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    const gtag = function (..._args: unknown[]) {
      window.dataLayer?.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', googleMeasurementId)
  }

  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
  if (plausibleDomain) {
    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = plausibleDomain
    script.src = 'https://plausible.io/js/plausible.js'
    document.head.appendChild(script)
  }
}

ReactDOM.render(
  <React.StrictMode>
    <LocaleProvider>
      <AlertProvider>
        <App />
      </AlertProvider>
    </LocaleProvider>
  </React.StrictMode>,
  document.getElementById('root')
)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
