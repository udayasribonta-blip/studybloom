import { syllabusLibrary } from './syllabus-library.js'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function aiTutorApi(env) {
  return {
    name: 'studybloom-ai-tutor-api',
    configureServer(server) {
      server.middlewares.use('/api/tutor', async (req, res) => {
        const send = (status, body) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(body))
        }

        if (req.method !== 'POST') return send(405, { error: 'Use POST to ask the tutor.' })

        const apiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY
        if (!apiKey) {
          return send(503, { error: 'Gemini setup is not finished yet. Add GEMINI_API_KEY to the project .env file and restart the dev server.' })
        }

        try {
          let raw = ''
          for await (const chunk of req) {
            raw += chunk
            if (raw.length > 12_000_000) return send(413, { error: 'That image is too large. Please use an image smaller than 8 MB.' })
          }

          const body = JSON.parse(raw || '{}')
          const question = typeof body.question === 'string' ? body.question.trim().slice(0, 4000) : ''
          const history = Array.isArray(body.history) ? body.history.slice(-8) : []
          const image = body.image

          if (!question && !image) return send(400, { error: 'Type a question or attach a screenshot first.' })
          if (image && (typeof image.dataUrl !== 'string' || !/^data:image\/(png|jpeg|webp);base64,/.test(image.dataUrl))) {
            return send(400, { error: 'Please attach a PNG, JPG, or WebP screenshot.' })
          }

          const contents = history
            .filter((item) => ['user', 'assistant'].includes(item?.role) && typeof item?.content === 'string')
            .map((item) => ({ role: item.role === 'assistant' ? 'model' : 'user', parts: [{ text: item.content.slice(0, 4000) }] }))
          const currentParts = []
          if (question) currentParts.push({ text: question })
          if (image) {
            const [, mimeType, data] = image.dataUrl.match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/)
            currentParts.push({ inlineData: { mimeType, data } })
          }
          contents.push({ role: 'user', parts: currentParts })

          const model = process.env.GEMINI_MODEL || env.GEMINI_MODEL || 'gemini-3.8-flash'
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: 'POST',
            headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: 'You are StudyBloom Tutor, a patient study helper. Explain concepts in simple, clear language with short steps and a small example when helpful. For calculations, show the formula and each substitution. Read uploaded study screenshots and explain the visible question or diagram. If the image is unclear, say what part is unreadable. Reply in the language the student uses.' }] },
              contents,
              generationConfig: { maxOutputTokens: 1200 },
            }),
          })
          const result = await response.json()
          if (!response.ok) {
            const message = result?.error?.message || 'Gemini could not answer right now.'
            return send(502, { error: message })
          }
          const answer = result.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim()
          if (!answer) return send(502, { error: 'The AI returned an empty answer. Please try again.' })
          return send(200, { answer })
        } catch (error) {
          console.error('StudyBloom Gemini tutor request failed:', error)
          return send(500, { error: 'Could not reach Gemini. Check your connection and try again.' })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: mode === 'production' ? '/studybloom/' : '/',
    plugins: [react(), aiTutorApi(env), syllabusLibrary()],
  }
})
