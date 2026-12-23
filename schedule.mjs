const clocks = new Map()
const minuteMs = 60_000
const durations = [30, 60, 90]

export function localTime(ms, zone) {
  if (!clocks.has(zone)) {
    clocks.set(zone, new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    }))
  }
  const fields = {}
  for (const {type, value} of clocks.get(zone).formatToParts(ms)) fields[type] = value
  const {year, month, day, hour, minute} = fields
  return {date: `${year}-${month}-${day}`, time: `${hour}:${minute}`, minute: hour * 60 + Number(minute)}
}

export function daySlots(date, people, duration) {
  const midnight = Date.parse(date + 'T00:00:00Z')
  if (!Number.isFinite(midnight) || !durations.includes(duration) || !people.length) return []
  if (people.some(({from, to}) => !Number.isInteger(from) || !Number.isInteger(to)
    || from < 0 || to > 1440 || from >= to)) return []

  // UTC+14 through UTC-12 cover the selected day. Count real quarters so
  // skipped or repeated wall times never change the meeting's elapsed length.
  const starts = []
  let run = 0
  for (let offset = -14 * 60; offset < 36 * 60; offset += 15) {
    const ms = midnight + offset * minuteMs
    const fits = people.every(({zone, from, to}, index) => {
      const local = localTime(ms, zone)
      return (index !== 0 || local.date === date) && local.minute >= from && local.minute + 15 <= to
    })
    run = fits ? run + 15 : 0
    if (run >= duration) starts.push(ms - (duration - 15) * minuteMs)
  }
  return starts
}

export function meetingIcs(start, duration, now = Date.now()) {
  if (!durations.includes(duration)) throw new RangeError('Unsupported meeting duration')
  const stamp = ms => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Orchestrator//Overlap//EN',
    'BEGIN:VEVENT', `UID:${stamp(start)}-${duration}-${Number(now)}@overlap.invalid`,
    `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(start + duration * minuteMs)}`, 'SUMMARY:Team sync',
    'END:VEVENT', 'END:VCALENDAR', ''
  ].join('\r\n')
}
