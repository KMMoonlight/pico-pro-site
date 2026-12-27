'use strict'

const english = document.documentElement.lang === 'en'
const chapters = [...document.querySelectorAll('.manual aside a')].map(link => ({
  link, section: document.querySelector(link.hash)
}))
function currentChapter() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const current = atEnd ? chapters.at(-1) : chapters.filter(item =>
    item.section.getBoundingClientRect().top <= 135
  ).at(-1) || chapters[0]
  for (const item of chapters) {
    if (current === item) item.link.setAttribute('aria-current', 'location')
    else item.link.removeAttribute('aria-current')
  }
}
currentChapter()
addEventListener('scroll', currentChapter, {passive: true})
addEventListener('resize', currentChapter)

for (const copy of document.querySelectorAll('.sample button')) {
  const example = copy.closest('.sample').querySelector('pre code')
  copy.hidden = false
  const normal = copy.textContent
  let reset
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(example.textContent)
      copy.textContent = english ? 'Copied' : '已复制'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(example)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      copy.textContent = english ? 'Selected. Copy manually.' : '已选中，请手动复制'
    }
    clearTimeout(reset)
    reset = setTimeout(() => { copy.textContent = normal }, 2400)
  })
}

const api = document.getElementById('api')
const lookup = api.querySelector('.lookup')
const query = document.getElementById('query')
const category = document.getElementById('category')
const matches = document.getElementById('matches')
const clearSearch = document.getElementById('clear-search')
const toggleEntries = document.getElementById('toggle-entries')
const groups = [...api.querySelectorAll('.api-group')]
const entries = [...api.querySelectorAll('.entry')].map(entry => ({
  entry,
  category: entry.closest('.api-group').dataset.category,
  name: entry.dataset.name.toLowerCase(),
  text: [...entry.querySelectorAll('summary, dl, p')].map(el => el.textContent).join(' ').toLowerCase()
}))
let visible = []
function updateToggle() {
  const expanded = visible.every(item => item.entry.open)
  toggleEntries.textContent = english ? (expanded ? 'Collapse all' : 'Expand all') : (expanded ? '全部收起' : '全部展开')
}
function filterEntries() {
  const input = query.value.trim().toLowerCase()
  const term = input.replace(/\(\s*\)$/, '')
  const words = term.split(/\s+/)
  const candidates = entries.filter(item => !category.value || item.category === category.value)
  const byName = candidates.filter(item => input === term ? item.name.includes(term) : item.name === term)
  visible = byName.length ? byName : candidates.filter(item => words.every(word => item.text.includes(word)))
  const selected = new Set(visible)
  for (const item of entries) item.entry.hidden = !selected.has(item)
  for (const group of groups) group.hidden = !group.querySelector('.entry:not([hidden])')
  if (term && visible.length === 1) visible[0].entry.open = true
  matches.textContent = english ? (visible.length === 1 ? '1 entry' : visible.length + ' entries') : '共 ' + visible.length + ' 项'
  document.getElementById('no-match').hidden = visible.length > 0
  clearSearch.hidden = !query.value && !category.value
  toggleEntries.hidden = !visible.length
  updateToggle()
}
function search() {
  // Keep the first result in view when searching from the sticky toolbar.
  const offset = lookup.parentElement.getBoundingClientRect().top -
    document.querySelector('header').getBoundingClientRect().bottom
  if (offset < 0) scrollBy({top:offset, behavior:'instant'})
  filterEntries()
}
function resetSearch() {
  query.value = category.value = ''
  search()
}
lookup.hidden = false
filterEntries()
query.addEventListener('input', search)
category.addEventListener('change', search)
clearSearch.addEventListener('click', () => {
  resetSearch()
  query.focus({preventScroll:true})
})
toggleEntries.addEventListener('click', () => {
  const open = !visible.every(item => item.entry.open)
  for (const item of visible) item.entry.open = open
  updateToggle()
})
api.addEventListener('toggle', updateToggle, true)

function revealEntry() {
  const entry = document.getElementById(location.hash.slice(1))
  if (!entry?.classList.contains('entry')) return
  if (entry.hidden) resetSearch()
  entry.open = true
  entry.scrollIntoView({behavior:'instant'})
  currentChapter()
}
query.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing || !visible.length) return
  event.preventDefault()
  const best = visible.find(item => item.name === query.value.trim().toLowerCase()) || visible[0]
  location.hash = best.entry.id
  revealEntry()
  best.entry.querySelector('summary').focus({preventScroll:true})
})
addEventListener('hashchange', revealEntry)
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#api-"]')
  if (link && link.hash === location.hash) revealEntry()
})
revealEntry()
