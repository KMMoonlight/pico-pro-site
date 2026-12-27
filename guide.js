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

// Both views read the same pixels. The highlight only belongs on the overview.
function setupViewportDemo() {
  const demo = document.querySelector('.view-demo')
  if (!demo) return
  const map = demo.querySelector('#pan-map')
  const overview = map.getContext('2d')
  const visible = demo.querySelector('#pan-output').getContext('2d')
  const scene = document.createElement('canvas')
  scene.width = scene.height = 256
  const ctx = scene.getContext('2d')
  if (!ctx || !visible || !overview) return

  const tiles = [
    ['#522a57', '#ff668d', ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...']],
    ['#253571', '#ffd571', ['...##...', '...##...', '########', '.######.', '..####..', '.######.', '.##..##.']],
    ['#13464a', '#64f4bd', ['...##...', '..####..', '.######.', '..####..', '.######.', '########', '...##...']],
    ['#3c2a75', '#77dafa', ['..####..', '.######.', '########', '########', '.######.', '..####..', '...##...']]
  ]
  tiles.forEach(([base, ink, rows], index) => {
    const ox = index % 2 * 128, oy = Math.floor(index / 2) * 128
    ctx.fillStyle = base
    ctx.fillRect(ox, oy, 128, 128)
    ctx.fillStyle = '#ffffff36'
    for (let i = 8; i < 128; i += 16) {
      for (let j = 8; j < 128; j += 16) ctx.fillRect(ox+i, oy+j, 2, 2)
    }
    const x0 = ox ? 144 : 80, y0 = oy ? 144 : 80
    for (const shadow of [true, false]) {
      ctx.fillStyle = shadow ? '#100e26' : ink
      rows.forEach((row, j) => [...row].forEach((pixel, i) => {
        if (pixel === '#') ctx.fillRect(x0+i*4, y0+j*4+(shadow ? 4 : 0), 4, 4)
      }))
    }
    ctx.fillStyle = '#ffffffb0'
    ctx.fillRect(x0+8, y0+4, 4, 4)
  })

  const output = demo.querySelector('output')
  let x, y
  const clamp = n => Math.max(0, Math.min(128, Math.floor(n)))
  function pan(left, top) {
    x = clamp(left)
    y = clamp(top)
    visible.drawImage(scene, x, y, 128, 128, 0, 0, 128, 128)
    overview.drawImage(scene, 0, 0)
    overview.fillStyle = '#05041b88'
    overview.fillRect(0, 0, 256, 256)
    overview.drawImage(visible.canvas, x, y)
    overview.strokeStyle = '#fff'
    overview.lineWidth = 2
    overview.strokeRect(x+1, y+1, 126, 126)
    output.value = `viewport(${x}, ${y})`
  }

  function position(event) {
    const box = map.getBoundingClientRect()
    return [(event.clientX-box.left)*256/box.width, (event.clientY-box.top)*256/box.height]
  }
  let dx, dy
  map.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return
    const [px, py] = position(event)
    const inside = px >= x && px < x+128 && py >= y && py < y+128
    dx = inside ? px-x : 64
    dy = inside ? py-y : 64
    map.setPointerCapture(event.pointerId)
    pan(px-dx, py-dy)
  })
  map.addEventListener('pointermove', event => {
    if (!event.isPrimary || !map.hasPointerCapture(event.pointerId)) return
    const [px, py] = position(event)
    pan(px-dx, py-dy)
  })
  map.addEventListener('keydown', event => {
    const delta = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[event.key]
    if (!delta) return
    event.preventDefault()
    pan(x+delta[0], y+delta[1])
  })
  demo.querySelector('button').addEventListener('click', () => pan(64, 64))
  pan(64, 64)
  demo.hidden = false
}
setupViewportDemo()
