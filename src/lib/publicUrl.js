export const toPublicUrl = (value) => {
  if (!value) return ''
  if (/^(?:[a-z]+:)?\/\//i.test(value) || /^(?:data|blob|mailto|tel):/i.test(value)) {
    return value
  }

  const path = value.replace(/^public\//, '').replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${path}`
}
