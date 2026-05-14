function anthropicDevProxy() {
  return {
    name: 'frame-anthropic-proxy',
    configureServer(server) {
      server.middlewares.use('/api/messages', async (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const raw = Buffer.concat(chunks).toString('utf8')
        let body
        try {
          body = JSON.parse(raw || '{}')
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: { message: 'Invalid JSON body' } }))
          return
        }
        const apiKey = process.env.ANTHROPIC_API_KEY || process.env.VITE_ANTHROPIC_API_KEY
        if (!apiKey) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error: {
                message:
                  'Missing ANTHROPIC_API_KEY (or VITE_ANTHROPIC_API_KEY for local dev only). Add to .env.local'
              }
            })
          )
          return
        }
        try {
          const r = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': apiKey,
              'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify(body)
          })
          const text = await r.text()
          res.statusCode = r.status
          res.setHeader('Content-Type', r.headers.get('content-type') || 'application/json')
          res.end(text)
        } catch (e) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: { message: e?.message || 'Upstream fetch failed' } }))
        }
      })
    }
  }
}

export default anthropicDevProxy
