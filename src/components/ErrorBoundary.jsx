import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100dvh',
            padding: 24,
            fontFamily: 'system-ui, sans-serif',
            background: '#F7F4EF',
            color: '#1C1C1C'
          }}
        >
          <h1 style={{ fontSize: 20, marginBottom: 12 }}>FRAME failed to start</h1>
          <p style={{ marginBottom: 8 }}>Open DevTools → Console for details. Common fixes:</p>
          <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
            <li>Hard refresh (⌘⇧R) or clear site data if an old PWA/service worker is cached.</li>
            <li>Confirm this deployment is the FRAME repo (not another Vercel project).</li>
            <li>Set env vars: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, ANTHROPIC_API_KEY.</li>
          </ul>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontSize: 13,
              background: '#fff',
              padding: 12,
              borderRadius: 8,
              border: '1px solid #E8E4DE'
            }}
          >
            {String(this.state.error?.message || this.state.error)}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}
