// The static language links also work without storage or JavaScript.
;(() => {
  const english = document.documentElement.lang === 'en'
  const current = new URL(location.href)
  const pref = 'pico-pro-site.language'
  const explicitChinese = current.searchParams.get('lang') === 'zh'
  try {
    if (explicitChinese || english) {
      localStorage.setItem(pref, english ? 'en' : 'zh')
    } else if (localStorage.getItem(pref) === 'en') {
      const other = new URL(document.querySelector('link[hreflang="en"]').href)
      other.search = current.search
      other.hash = current.hash
      location.replace(other.href)
      return
    }
  } catch { /* Storage may be blocked. The page URL still identifies its language. */ }
  if (explicitChinese && location.protocol !== 'file:') {
    current.searchParams.delete('lang')
    history.replaceState(history.state, '', current.href)
  }

  document.addEventListener('DOMContentLoaded', () => {
    const switcher = document.querySelector('.language')
    const destination = new URL(switcher.href)
    const updateLink = () => {
      const chapter = document.querySelector('aside [aria-current]')
      const active = chapter || document.querySelector('nav [aria-current="location"]')
      let hash = active?.hash || ''
      if ((chapter && scrollY < 80) || hash === '#home') hash = ''
      if (!chapter && ['#downloads','#arcade'].includes(location.hash)) hash = location.hash
      if (hash === '#api') {
        const toolbar = document.querySelector('.lookup').getBoundingClientRect()
        const focused = [...document.querySelectorAll('.entry[open]:not([hidden])')].find(entry => {
          const rect = entry.getBoundingClientRect()
          return rect.bottom > toolbar.bottom && rect.top < innerHeight
        })
        if (focused) hash = '#' + focused.id
      }
      destination.hash = hash
      switcher.href = destination.href
    }
    destination.hash = current.hash
    switcher.href = destination.href
    switcher.addEventListener('pointerenter', updateLink)
    switcher.addEventListener('focus', updateLink)
    switcher.addEventListener('click', updateLink)
  })
})()
