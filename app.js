'use strict'

const downloads = document.getElementById('downloads')
const links = document.querySelectorAll('nav a[href^="#"]')
function setNavigation() {
  const viewingDownloads = scrollY > 0 && (downloads.getBoundingClientRect().top < 180
    || scrollY + innerHeight >= document.documentElement.scrollHeight - 1)
  for (const link of links) {
    if (link.hash === (viewingDownloads ? '#downloads' : '#home')) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
addEventListener('scroll', setNavigation, {passive: true})
addEventListener('resize', setNavigation)
setNavigation()
