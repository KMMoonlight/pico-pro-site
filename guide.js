'use strict'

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

const copy = document.getElementById('copy')
const example = document.getElementById('example')
copy.hidden = false
let reset
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(example.textContent)
    copy.textContent = '已复制'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(example)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = '已选中，请手动复制'
  }
  clearTimeout(reset)
  reset = setTimeout(() => { copy.textContent = '复制代码' }, 2400)
})
