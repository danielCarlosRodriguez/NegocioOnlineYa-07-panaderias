const { v2: cloudinary } = require('cloudinary')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token || token !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { data, section, field } = req.body || {}

  if (!data) {
    return res.status(400).json({ error: 'Falta el campo data (base64)' })
  }

  const siteId  = process.env.SITE_ID || 'demo'
  const folder  = `negocioonlineya/${siteId}`
  const publicId = field ? `${section}-${field}` : undefined

  try {
    const result = await cloudinary.uploader.upload(data, {
      folder,
      ...(publicId && { public_id: publicId, overwrite: true }),
      resource_type: 'image',
    })

    return res.status(200).json({ url: result.secure_url })
  } catch (err) {
    console.error('[upload] Cloudinary error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
