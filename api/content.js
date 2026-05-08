const { MongoClient } = require('mongodb')
const defaultContent = require('../src/content/default.json')

const SITE_ID = process.env.SITE_ID || 'template-01'
let client

function isExpiredUrl(val) {
  return typeof val === 'string' && val.includes('lh3.googleusercontent.com')
}

function mergeSection(defaultSection, storedSection) {
  if (
    defaultSection &&
    typeof defaultSection === 'object' &&
    !Array.isArray(defaultSection) &&
    storedSection &&
    typeof storedSection === 'object' &&
    !Array.isArray(storedSection)
  ) {
    const merged = { ...defaultSection }
    for (const [k, v] of Object.entries(storedSection)) {
      merged[k] = isExpiredUrl(v) ? defaultSection[k] : v
    }
    return merged
  }
  return isExpiredUrl(storedSection) ? defaultSection : (storedSection ?? defaultSection)
}

function mergeContent(defaults, stored) {
  if (!stored || typeof stored !== 'object') return defaults
  const result = { ...defaults }
  for (const [key, defaultSection] of Object.entries(defaults)) {
    result[key] = mergeSection(defaultSection, stored[key])
  }
  for (const [key, value] of Object.entries(stored)) {
    if (!(key in result)) result[key] = isExpiredUrl(value) ? undefined : value
  }
  return result
}

async function getCollection() {
  if (!client) {
    client = new MongoClient(process.env.MONGODB_URI)
    await client.connect()
  }
  return client.db('negocioonlineya').collection('sites')
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')

  if (req.method === 'GET') {
    try {
      const col = await getCollection()
      const doc = await col.findOne({ siteId: SITE_ID })
      return res.status(200).json(mergeContent(defaultContent, doc?.content))
    } catch {
      return res.status(200).json(defaultContent)
    }
  }

  if (req.method === 'PUT') {
    const password = (req.headers.authorization || '').replace('Bearer ', '')
    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'No autorizado' })
    }
    try {
      const col = await getCollection()
      await col.updateOne(
        { siteId: SITE_ID },
        { $set: { siteId: SITE_ID, content: req.body, updatedAt: new Date() } },
        { upsert: true }
      )
      return res.status(200).json({ ok: true })
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  res.status(405).json({ error: 'Method not allowed' })
}
