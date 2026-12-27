'use strict'

const games = [
  ['10-dusk', '暮色公路', 'Dusk Run', '街机', '在倒计时结束前通过 5 个检查点。收集绿色能量，避开前方慢车。', '← → 转向|Z 加速|↓ 刹车|X 增压'],
  ['03-sky', '云间灯火', 'Sky Wick', '动作', '跃上浮岛，依次点亮 5 座信标。收集晶石可以再冲刺一次。', '← → 移动|Z 跳跃|方向键 + X 冲刺'],
  ['07-sun', '逐日巡航', 'Sun Patrol', '射击', '穿过两波敌机，击破太阳核心。能量蓄满后，用闪光清除敌方子弹。', '方向键 移动|Z 按住连射|X 闪光'],
  ['02-moss', '苔池游蛇', 'Moss Loop', '益智', '游过相通的池塘边界，收集 18 朵花。小心石头和自己的尾巴。', '方向键 转弯|Z 按住加速|X 断尾两节'],
  ['01-prism', '棱彩落珠', 'Prism Fall', '益智', '横竖连起至少 4 颗同色宝石。利用连锁反应，消除 32 颗宝石。', '← → 移动|↓ 加速|Z 旋转|X 直接落底'],
  ['06-post', '云海邮差', 'Post Hopper', '动作', '借着往返的飞艇跳过云海，送出 3 封信。登岸前先对准邮箱。', '方向键 逐格跳跃'],
  ['04-pearl', '珍珠潮', 'Pearl Tide', '街机', '弹起珍珠，击碎 3 片珊瑚礁。珍珠下坠时，可以用脉冲救球。', '← → 移动|Z 发球|X 脉冲'],
  ['05-orbit', '环轨采矿', 'Orbit Haul', '射击', '击碎岩石，收集 12 块矿石。转向时，飞船仍会沿原方向滑行。', '← → 旋转|↑ 推进|Z 开火|X 吸引矿石'],
  ['08-kiln', '守窑人', 'Kiln Keeper', '益智', '在 6 个窑室中把火种推到炉口。贴墙推之前，记得给自己留条退路。', '方向键 移动和推箱|Z 撤销|X 重置本关'],
  ['09-flux', '光环对拍', 'Flux Rally', '街机', '守住左边的球门，抢先拿到 7 分。球穿过金色光环，这一回合得分翻倍。', '方向键 移动|Z 短暂提速'],
]

const $ = selector => document.querySelector(selector)
const player = $('#player')
const shelf = $('.shelf')

for (const [index, game] of games.entries()) {
  const [, name, title, genre] = game
  const item = $('#game').content.firstElementChild.cloneNode(true)
  item.dataset.genre = genre
  item.setAttribute('aria-label', '试玩' + name + ' ' + title + ' · ' + genre)
  item.querySelector('strong').textContent = name
  item.querySelector('small').textContent = title
  // Each atlas has two columns. The second has one additional row.
  const cover = item.querySelector('.cover span')
  if (index >= 4) cover.classList.add('second')
  const row = index < 4 ? Math.floor(index / 2) * 100 : Math.floor((index - 4) / 2) * 50
  cover.style.backgroundPosition = (index % 2) * 100 + '% ' + row + '%'
  item.addEventListener('click', () => play(game))
  shelf.append(item)
}

for (const button of document.querySelectorAll('.filters button')) {
  button.addEventListener('click', () => {
    for (const sibling of button.parentElement.children) {
      sibling.setAttribute('aria-pressed', String(sibling === button))
    }
    if (button.dataset.screen) {
      const image = $('.tour img')
      image.src = 'images/' + button.dataset.screen + '.png'
      image.alt = 'pico-pro ' + button.textContent + '界面'
      return
    }
    const category = button.textContent
    let total = 0
    for (const item of shelf.children) {
      item.hidden = category !== '全部' && item.dataset.genre !== category
      if (!item.hidden) total++
    }
    $('.count').textContent = total
  })
}

function setNavigation() {
  const browsing = scrollY > 0 && ($('#arcade').getBoundingClientRect().top < 180
    || scrollY + innerHeight >= document.documentElement.scrollHeight - 1)
  for (const link of document.querySelectorAll('nav a[href^="#"]')) {
    if (link.hash === (browsing ? '#arcade' : '#home')) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
addEventListener('scroll', setNavigation, {passive: true})
addEventListener('resize', setNavigation)
setNavigation()

for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => document.getElementById(button.dataset.open).showModal()
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.matches('[data-dismiss]')) dialog.close()
  })
}

let frame
function play([file, name, title, genre, description, keys]) {
  $('#game-heading').textContent = name + ' · ' + title
  $('.goal').textContent = description
  const instructions = $('.instructions')
  instructions.replaceChildren()
  for (const row of ('Z 开始或重试|' + keys + '|P 暂停').split('|')) {
    const index = row.lastIndexOf(' ')
    const key = document.createElement('kbd')
    key.textContent = row.slice(0, index)
    const value = document.createElement('span')
    value.textContent = row.slice(index + 1)
    instructions.append(key, value)
  }
  $('.info a').href = 'carts/' + file + '.pp'
  frame = document.createElement('iframe')
  frame.title = title
  frame.src = 'play/' + file.split('-')[1] + '.html'
  $('.screen').replaceChildren(frame)
  player.showModal()
  player.scrollTop = 0
}
player.addEventListener('close', () => {
  frame?.remove()
  frame = null
  held.clear()
})
addEventListener('message', event => {
  if (event.source === frame?.contentWindow && event.data === 'close-player') player.close()
})

// Forward input when focus is on the dialog or its touch controls.
// The original export handles input directly when focus is inside the frame.
const held = new Map()
const keys = {KeyA:'ArrowLeft', KeyD:'ArrowRight', KeyW:'ArrowUp', KeyS:'ArrowDown', Space:'KeyZ'}
function input(id, code) {
  const before = held.get(id)
  if (before === code) return
  held.delete(id)
  if (before && ![...held.values()].includes(before)) {
    frame?.contentWindow.postMessage({type:'keyup', code:before}, '*')
  }
  if (code) {
    if (![...held.values()].includes(code)) {
      frame?.contentWindow.postMessage({type:'keydown', code}, '*')
    }
    held.set(id, code)
  }
}
for (const type of ['keydown', 'keyup']) {
  addEventListener(type, event => {
    if (!player.open || event.ctrlKey || event.metaKey || event.altKey) return
    const code = keys[event.code] || event.code
    if (!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','KeyP','KeyZ','KeyX'].includes(code)) return
    event.preventDefault()
    if (!event.repeat) input(event.code, type === 'keydown' ? code : null)
  })
}
for (const button of document.querySelectorAll('[data-key]')) {
  button.addEventListener('pointerdown', event => {
    event.preventDefault()
    button.setPointerCapture(event.pointerId)
    input(event.pointerId, button.dataset.key)
  })
  button.addEventListener('lostpointercapture', event => input(event.pointerId, null))
  button.addEventListener('contextmenu', event => event.preventDefault())
  button.onclick = event => {
    if (event.detail === 0) {
      input('click', button.dataset.key)
      input('click', null)
    }
  }
}
addEventListener('blur', () => {
  for (const id of held.keys()) input(id, null)
})
