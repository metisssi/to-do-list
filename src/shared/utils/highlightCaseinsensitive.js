const escapeHTML = (unsafeString) => {
  return unsafeString
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const escapeRegExp = (unsafeString) => {
  return unsafeString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const highlightCaseinsensitive = (text, query) => {
  const queryFormatted = query.trim()

  if (queryFormatted.length === 0) {
    return escapeHTML(text)
  }

  const pattern = new RegExp(`(${escapeRegExp(queryFormatted)})`, 'gi')

  return text
    .split(pattern)
    .map((part, index) =>
      index % 2 === 1
        ? `<mark>${escapeHTML(part)}</mark>`
        : escapeHTML(part)
    )
    .join('')
}