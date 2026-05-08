const { Resend } = require('resend')

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL

  if (!apiKey || !to) {
    return res.status(500).json({ error: 'Configuración incompleta en el servidor' })
  }

  const { nombre, email, telefono, mensaje } = req.body || {}

  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: 'Faltan campos requeridos' })
  }

  const resend = new Resend(apiKey)

  try {
    const { data, error } = await resend.emails.send({
      from: `Sitio Web <contacto@negocioonlineya.com>`,
      to: [to],
      reply_to: email,
      subject: `Nuevo mensaje de ${nombre}`,
      text: [
        `Nombre: ${nombre}`,
        `Email: ${email}`,
        telefono ? `Teléfono: ${telefono}` : null,
        '',
        'Mensaje:',
        mensaje,
      ].filter((l) => l !== null).join('\n'),
    })

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}
