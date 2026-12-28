export const WHATSAPP_NUMBER = '917013217789'

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const defaultWaMessage =
  'Namaste Sri Vijaya Durga Travels! I would like to plan a journey. Could you please share the details?'

export const tourWaMessage = (tour) =>
  `Namaste Sri Vijaya Durga Travels! I am interested in the ${tour.name} (${tour.stops.length} stops). Please share the travel plan, available dates and next steps.`

export const configuratorWaMessage = (tourName) =>
  `Namaste Sri Vijaya Durga Travels! I would like to plan the ${tourName}. Please share the yatra plan, available departures and next steps.`

export const telLink = (number) => `tel:${number}`

export const formatDate = (iso) => {
  if (!iso) return 'Not set'
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const todayIso = () => {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
