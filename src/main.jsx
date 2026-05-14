import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { queryClient } from './lib/queryClient'
import { ThemeProvider } from './context/ThemeContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import App from './App'
import './index.css'

function getPersister() {
  if (typeof window === 'undefined') return undefined
  try {
    return createSyncStoragePersister({ storage: window.localStorage, key: 'frame-rq-cache' })
  } catch {
    return undefined
  }
}

const persister = getPersister()

const root = document.getElementById('root')
if (!root) {
  throw new Error('Missing #root in index.html')
}

const tree = (
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        {persister ? (
          <PersistQueryClientProvider client={queryClient} persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24 * 7 }}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </PersistQueryClientProvider>
        ) : (
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </QueryClientProvider>
        )}
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>
)

createRoot(root).render(tree)
