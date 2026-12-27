'use strict'

const english = document.documentElement.lang === 'en'
const games = [
  ['10-dusk', '暮色公路', 'Dusk Run', 'arcade',
    '在倒计时结束前通过 5 个检查点。收集绿色能量，避开前方慢车。',
    'Pass five checkpoints before time runs out. Pick up green energy and dodge slower cars.',
    [['← →','转向','Steer'],['Z','加速','Accelerate'],['↓','刹车','Brake'],['X','增压','Boost']]],
  ['03-sky', '云间灯火', 'Sky Wick', 'action',
    '跃上浮岛，依次点亮 5 座信标。收集晶石可以再冲刺一次。',
    'Jump between floating islands and light five beacons in order. Grab a crystal to recharge your dash.',
    [['← →','移动','Move'],['Z','跳跃','Jump'],['方向键 + X','冲刺','Dash']]],
  ['07-sun', '逐日巡航', 'Sun Patrol', 'shooter',
    '穿过两波敌机，击破太阳核心。能量蓄满后，用闪光清除敌方子弹。',
    'Fight through two waves of ships and destroy the solar core. When fully charged, use a flash to clear enemy bullets.',
    [['方向键','移动','Move'],['Z','按住连射','Hold to fire'],['X','闪光','Flash']]],
  ['02-moss', '苔池游蛇', 'Moss Loop', 'puzzle',
    '游过相通的池塘边界，收集 18 朵花。小心石头和自己的尾巴。',
    'Collect 18 flowers. Swim off one edge of the pond to emerge on the other side. Avoid rocks and your own tail.',
    [['方向键','转弯','Turn'],['Z','按住加速','Hold to speed up'],['X','断尾两节','Shed two tail segments']]],
  ['01-prism', '棱彩落珠', 'Prism Fall', 'puzzle',
    '横竖连起至少 4 颗同色宝石。利用连锁反应，消除 32 颗宝石。',
    'Connect four or more gems of the same color horizontally or vertically. Chain matches to clear 32 gems.',
    [['← →','移动','Move'],['↓','加速','Soft drop'],['Z','旋转','Rotate'],['X','直接落底','Hard drop']]],
  ['06-post', '云海邮差', 'Post Hopper', 'action',
    '借着往返的飞艇跳过云海，送出 3 封信。登岸前先对准邮箱。',
    'Hop across passing airships to deliver three letters. Line up with the mailbox before you land.',
    [['方向键','逐格跳跃','Hop one tile']]],
  ['04-pearl', '珍珠潮', 'Pearl Tide', 'arcade',
    '弹起珍珠，击碎 3 片珊瑚礁。珍珠下坠时，可以用脉冲救球。',
    'Bounce the pearl to break through three reefs. Use a pulse to save a falling pearl.',
    [['← →','移动','Move'],['Z','发球','Serve'],['X','脉冲','Pulse']]],
  ['05-orbit', '环轨采矿', 'Orbit Haul', 'shooter',
    '击碎岩石，收集 12 块矿石。转向时，飞船仍会沿原方向滑行。',
    'Break up rocks and collect 12 pieces of ore. Your ship keeps drifting as you turn.',
    [['← →','旋转','Rotate'],['↑','推进','Thrust'],['Z','开火','Fire'],['X','吸引矿石','Attract ore']]],
  ['08-kiln', '守窑人', 'Kiln Keeper', 'puzzle',
    '在 6 个窑室中把火种推到炉口。贴墙推之前，记得给自己留条退路。',
    'Push the embers to the furnace openings in six chambers. Leave room to move before pushing anything against a wall.',
    [['方向键','移动和推箱','Move and push'],['Z','撤销','Undo'],['X','重置本关','Reset level']]],
  ['09-flux', '光环对拍', 'Flux Rally', 'arcade',
    '守住左边的球门，抢先拿到 7 分。球穿过金色光环，这一回合得分翻倍。',
    'Defend the left goal and be the first to score seven points. Send the ball through a golden ring to double the value of the rally.',
    [['方向键','移动','Move'],['Z','短暂提速','Burst of speed']]]
]

const $ = selector => document.querySelector(selector)
const player = $('#player')
const shelf = $('.shelf')

for (const [index, game] of games.entries()) {
  const [, name, title, genre] = game
  const item = $('#game').content.firstElementChild.cloneNode(true)
  item.dataset.genre = genre
  const label = $('.filters [data-genre="' + genre + '"]').textContent
  item.setAttribute('aria-label', (english ? 'Play ' + title : '试玩' + name + ' ' + title) + ' · ' + label)
  item.querySelector('strong').textContent = english ? title : name
  item.querySelector('small').textContent = english ? label : title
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
    const category = button.dataset.genre
    let total = 0
    for (const item of shelf.children) {
      item.hidden = category !== 'all' && item.dataset.genre !== category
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
function play([file, name, title, , description, englishDescription, keys]) {
  $('#game-heading').textContent = english ? title : name + ' · ' + title
  $('.goal').textContent = english ? englishDescription : description
  const instructions = $('.instructions')
  instructions.replaceChildren()
  for (const [button,zh,en] of [['Z','开始或重试','Start or retry'], ...keys, ['P','暂停','Pause']]) {
    const key = document.createElement('kbd')
    key.textContent = english ? button.replace('方向键','Arrows') : button
    const value = document.createElement('span')
    value.textContent = english ? en : zh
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
