import assert from 'node:assert/strict'
import test from 'node:test'
import { daySlots, localTime, meetingIcs } from '../examples/overlap/schedule.mjs'

const hours = (zone, from = 9, to = 18) => ({zone, from: from * 60, to: to * 60})
const team = [hours('America/Los_Angeles'), hours('America/New_York'), hours('Europe/London')]

test('the US changes clocks before London, temporarily adding an hour of overlap', () => {
  assert.deepEqual(daySlots('2027-03-12', team, 60), [Date.UTC(2027, 2, 12, 17)])
  assert.deepEqual(daySlots('2027-03-19', team, 60),
    [0, 15, 30, 45, 60].map(min => Date.UTC(2027, 2, 19, 16, min)))
  assert.deepEqual(daySlots('2027-03-29', team, 60), [Date.UTC(2027, 2, 29, 16)])
  assert.deepEqual(daySlots('2027-03-12', team, 90), [])
})

test('half-hour and quarter-hour offsets preserve the last valid start', () => {
  const people = [hours('Asia/Kolkata', 9, 10), hours('Asia/Kathmandu', 9, 10)]
  assert.deepEqual(daySlots('2027-03-19', people, 30),
    [Date.UTC(2027, 2, 19, 3, 30), Date.UTC(2027, 2, 19, 3, 45)])
})

test('the first city sets the date even when the second is a day behind', () => {
  const people = [hours('Pacific/Auckland', 9, 10.5), hours('America/New_York', 16, 17.5)]
  const start = Date.UTC(2027, 2, 18, 20)
  assert.deepEqual(daySlots('2027-03-19', people, 90), [start])
  assert.deepEqual(localTime(start, people[1].zone), {date: '2027-03-18', time: '16:00', minute: 960})
})

test('when New York repeats 01:30, only the second start stays inside 01:30–02:30', () => {
  const people = [hours('America/New_York', 1.5, 2.5)]
  assert.deepEqual(daySlots('2027-11-07', people, 60), [Date.UTC(2027, 10, 7, 6, 30)])
})

test('calendar event spans midnight in UTC', () => {
  const lines = meetingIcs(Date.UTC(2027, 2, 19, 23, 30), 90).split(/\r?\n/)
  for (const field of ['BEGIN:VEVENT', 'SUMMARY:Team sync', 'DTSTART:20270319T233000Z',
    'DTEND:20270320T010000Z', 'END:VEVENT']) {
    assert(lines.includes(field), 'Missing calendar field ' + field)
  }
})
