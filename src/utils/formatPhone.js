export function formatPhone(phone) {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
  if (digits.length > 10) return `+91 ${digits.slice(-10, -5)} ${digits.slice(-5)}`
  return phone
}
