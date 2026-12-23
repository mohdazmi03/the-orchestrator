import {daySlots, localTime, meetingIcs} from './schedule.mjs'

const $ = selector => document.querySelector(selector)
const cities = {
  'San Francisco': 'America/Los_Angeles', 'New York': 'America/New_York', London: 'Europe/London',
  Amsterdam: 'Europe/Amsterdam', Auckland: 'Pacific/Auckland', Bangkok: 'Asia/Bangkok',
  Berlin: 'Europe/Berlin', Cairo: 'Africa/Cairo', Chicago: 'America/Chicago',
  Denver: 'America/Denver', Dubai: 'Asia/Dubai', Dublin: 'Europe/Dublin',
  'Hong Kong': 'Asia/Hong_Kong', Istanbul: 'Europe/Istanbul', Jakarta: 'Asia/Jakarta',
  Johannesburg: 'Africa/Johannesburg', Kathmandu: 'Asia/Kathmandu', Kolkata: 'Asia/Kolkata',
  'Kuala Lumpur': 'Asia/Kuala_Lumpur', Lagos: 'Africa/Lagos', Lisbon: 'Europe/Lisbon',
  'Los Angeles': 'America/Los_Angeles', Madrid: 'Europe/Madrid', Manila: 'Asia/Manila',
  Melbourne: 'Australia/Melbourne', 'Mexico City': 'America/Mexico_City', Mumbai: 'Asia/Kolkata',
  Nairobi: 'Africa/Nairobi', Paris: 'Europe/Paris', Perth: 'Australia/Perth', Rome: 'Europe/Rome',
  'São Paulo': 'America/Sao_Paulo', Seoul: 'Asia/Seoul', Shanghai: 'Asia/Shanghai',
  Singapore: 'Asia/Singapore', Sydney: 'Australia/Sydney', Taipei: 'Asia/Taipei',
  Tokyo: 'Asia/Tokyo', Toronto: 'America/Toronto', Vancouver: 'America/Vancouver', UTC: 'UTC'
}
const names = Object.keys(cities).sort()
const day = $('#date')
const minutes = Array.from({length:49}, (_, i) => i * 30)
const pad = n => String(n).padStart(2, '0')
const clock = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60)
const dateLabel = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB',
  {timeZone:'UTC', weekday:'short', day:'numeric', month:'short', year:'numeric'})
const standard = city => ({city, from:540, to:1080})
let team = ['San Francisco','New York','London'].map(standard)
let selected
day.value = localTime(Date.now() + 86400000, cities['San Francisco']).date

function restore() {
  const query = new URLSearchParams(location.hash.slice(1))
  if (!query.size) return
  const members = query.getAll('city').map(value => {
    const [city, start, end] = value.split(',')
    return {city, from:Number(start), to:Number(end)}
  })
  const duration = Number(query.get('length'))
  const date = query.get('date')
  const valid = date && /^20\d\d-\d\d-\d\d$/.test(date) && Date.parse(date) > 0
    && new Date(date).toISOString().startsWith(date) && [30,60,90].includes(duration)
    && members.length >= 2 && members.length <= 6
    && members.every(p => names.includes(p.city) && minutes.includes(p.from)
      && minutes.includes(p.to) && p.from < p.to)
  if (!valid) {
    $('#notice').textContent = 'This link is incomplete. Showing the sample team instead.'
    return
  }
  day.value = date
  team = members
  $('#d' + duration).checked = true
  if (query.has('at')) selected = Number(query.get('at'))
}

function drawTeam() {
  $('#team').replaceChildren()
  for (const [index, p] of team.entries()) {
    const row = document.createElement('div')
    row.className = 'city'
    const initials = p.city.split(' ').map(word => word[0]).join('')
    row.innerHTML = '<span class="marker" aria-hidden="true">' + initials + '</span>' +
      '<select class="place" aria-label="City ' + (index + 1) + '"></select>' +
      '<div class="hours"><select aria-label="Start in ' + p.city + '"></select>to' +
      '<select aria-label="End in ' + p.city + '"></select></div>' +
      '<button class="remove" aria-label="Remove ' + p.city + '">×</button>'
    const [place, start, end] = row.querySelectorAll('select')
    for (const name of names) place.add(new Option(name, name, false, name === p.city))
    for (const m of minutes) {
      if (m < 1440) start.add(new Option(clock(m), m, false, m === p.from))
      if (m > 0) end.add(new Option(clock(m), m, false, m === p.to))
    }
    const remove = row.querySelector('button')
    remove.disabled = team.length <= 2
    remove.onclick = () => {
      team.splice(index, 1)
      drawTeam()
      update()
      $('#add').focus()
    }
    row.onchange = e => {
      p.city = place.value
      p.from = Number(start.value)
      p.to = Number(end.value)
      if (p.from >= p.to) {
        if (e.target === start) p.to = p.from + 30
        else p.from = p.to - 30
      }
      const field = [place,start,end].indexOf(e.target)
      drawTeam()
      $('#team').children[index].querySelectorAll('select')[field].focus()
      update()
    }
    $('#team').append(row)
  }
  $('#add').disabled = team.length === 6
}

function update(restoreLink = false) {
  if (!restoreLink) $('#notice').textContent = ''
  const duration = Number($('input[name=duration]:checked').value)
  if (!day.value || !day.checkValidity()) {
    day.value = day.defaultValue
    $('#notice').textContent = 'Choose a date between 2000 and 2099.'
  }
  day.defaultValue = day.value
  $('#day').textContent = dateLabel(day.value)
  $('#prev').disabled = day.value === day.min
  $('#next').disabled = day.value === day.max
  const people = team.map(p => ({...p, zone:cities[p.city]}))
  const slots = daySlots(day.value, people, duration)
  const stale = restoreLink && location.hash && !slots.includes(selected)
  if (stale) selected = undefined
  else if (!slots.includes(selected)) selected = slots[0]
  const query = new URLSearchParams({date:day.value, length:duration})
  for (const p of team) query.append('city', [p.city, p.from, p.to].join(','))
  if (selected != null) query.set('at', selected)
  if (!stale) history.replaceState(null, '', location.pathname + '#' + query)
  $('#summary').textContent = slots.length ? slots.length + ' shared start time' + (slots.length === 1 ? '' : 's') : 'No shared time'
  $('#hint').textContent = slots.length ? 'Start times and date in ' + team[0].city + '.' : 'Try a shorter meeting or change the working hours.'
  const labels = slots.map(ms => localTime(ms, people[0].zone).time)
  const buttons = slots.map((ms,i) => {
    const button = document.createElement('button')
    button.textContent = labels[i]
    if (labels.indexOf(labels[i]) !== labels.lastIndexOf(labels[i])) {
      button.textContent += ' (' + localTime(ms, 'UTC').time + ' UTC)'
    }
    button.setAttribute('aria-pressed', ms === selected)
    button.onclick = () => {
      selected = ms
      update()
      $('#slots button[aria-pressed=true]').focus({preventScroll:true})
    }
    return button
  })
  $('#slots').replaceChildren(...buttons)
  $('#copied').textContent = ''
  $('#manual').hidden = true
  $('#save').hidden = selected == null
  $('#share').hidden = selected == null
  if (selected == null) {
    $('#meeting').innerHTML = slots.length
      ? '<h2>Choose a time</h2><p>The shared time is unavailable. Pick a new start before saving.</p>'
      : '<h2>No match yet</h2><p>No ' + duration + '-minute meeting fits everyone’s hours on this date.</p>'
    $('#save').removeAttribute('href')
    return
  }
  const first = localTime(selected, people[0].zone)
  const finish = selected + duration * 60000
  const end = localTime(finish, people[0].zone)
  const nextDay = first.date !== end.date
  const transition = end.minute - first.minute + (nextDay ? 1440 : 0) !== duration
    || labels.indexOf(first.time) !== labels.lastIndexOf(first.time)
  const range = transition
    ? localTime(selected, 'UTC').time + ' – ' + localTime(finish, 'UTC').time + ' UTC'
    : first.time + ' – ' + end.time
  const subtitle = transition
    ? dateLabel(localTime(selected, 'UTC').date) + ' · ' + duration + ' min'
    : dateLabel(day.value) + ' · ' + team[0].city + (nextDay ? ' · Ends next day' : '')
  $('#meeting').innerHTML = '<h2>' + range + '</h2><p>' + subtitle + '</p>' +
    people.map(p => {
      const local = localTime(selected, p.zone)
      const detail = local.date === day.value ? '' : '<small>' + dateLabel(local.date) + '</small>'
      return '<div class="local"><span>' + p.city + detail + '</span><b>' + local.time + '</b></div>'
    }).join('')
  $('#save').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(meetingIcs(selected, duration))
}

$('#add').onclick = () => {
  const next = ['Paris', 'Chicago', 'Toronto', ...names].find(city => team.every(p => p.city !== city))
  team.push(standard(next))
  drawTeam()
  update()
  $('#team').lastElementChild.querySelector('select').focus()
}
$('#share').onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href)
    $('#copied').textContent = 'Meeting link copied'
  } catch {
    $('#manual').hidden = false
    $('#manual').value = location.href
    $('#manual').select()
  }
}
$('#prev').onclick = () => { day.stepDown(); update() }
$('#next').onclick = () => { day.stepUp(); update() }
day.onchange = () => update()
$('.duration').onchange = () => update()
window.addEventListener('hashchange', () => location.reload())
restore()
drawTeam()
update(true)
