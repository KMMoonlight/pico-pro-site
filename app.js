'use strict'

const downloads = document.getElementById('downloads')
const arcade = document.getElementById('arcade')
const links = document.querySelectorAll('nav a[href^="#"]')
function setNavigation() {
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  let active = '#home'
  if (downloads.getBoundingClientRect().top < 180) active = '#downloads'
  if (arcade.getBoundingClientRect().top < 180 || atEnd) {
    active = atEnd && location.hash === '#downloads' ? '#downloads' : '#arcade'
  }
  for (const link of links) {
    if (link.hash === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
addEventListener('scroll', setNavigation, {passive: true})
addEventListener('resize', setNavigation)
addEventListener('hashchange', setNavigation)
setNavigation()
