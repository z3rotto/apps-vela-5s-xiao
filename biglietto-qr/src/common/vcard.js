// Logica pura: si prova con node. Tutti i campi sono facoltativi.
const EMPTY = { nome: '', telefono: '', posta: '', sito: '' }

function parse(text) {
  const out = { nome: '', telefono: '', posta: '', sito: '' }
  try {
    const d = JSON.parse(text)
    Object.keys(out).forEach(k => { if (typeof d[k] === 'string') out[k] = d[k] })
  } catch (e) {}
  return out
}

// caratteri speciali di vCard 3.0 (RFC 2426)
const esc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

// stringa vuota se non c'è nessun dato
function vcard(d) {
  const v = {}
  Object.keys(EMPTY).forEach(k => { v[k] = (d[k] || '').trim() })
  if (!Object.keys(v).some(k => v[k])) return ''
  // l'ultima parola è il cognome
  const parts = v.nome.split(/\s+/)
  const cognome = parts.length > 1 ? parts.pop() : ''
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + esc(cognome) + ';' + esc(parts.join(' ')) + ';;;', 'FN:' + esc(v.nome || v.posta || v.telefono || v.sito)] // FN è obbligatorio in vCard 3.0
  if (v.telefono) lines.push('TEL;TYPE=CELL:' + esc(v.telefono))
  if (v.posta) lines.push('EMAIL:' + esc(v.posta))
  if (v.sito) lines.push('URL:' + v.sito)
  lines.push('END:VCARD')
  return lines.join('\r\n')
}

module.exports = { EMPTY, parse, vcard }
