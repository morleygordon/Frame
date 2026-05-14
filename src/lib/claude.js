/**
 * Calls Anthropic via same-origin /api/messages (Vercel serverless or Vite dev proxy).
 * Never put API keys in client bundles for production.
 */
export async function callClaude(systemPrompt, userMessage, imageBase64 = null, mediaType = 'image/jpeg') {
  const content = imageBase64
    ? [
        {
          type: 'image',
          source: { type: 'base64', media_type: mediaType, data: imageBase64 }
        },
        { type: 'text', text: userMessage }
      ]
    : userMessage

  const response = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: 'user', content }]
    })
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const msg = data?.error?.message || data?.message || response.statusText || 'Claude request failed'
    throw new Error(msg)
  }
  if (data.error) throw new Error(data.error.message || 'Claude API error')
  const text = data?.content?.[0]?.text
  if (!text) throw new Error('Empty response from Claude')
  return text
}

export default callClaude
