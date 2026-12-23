const reports = ['North','South','East','West','Central']
const query = new URLSearchParams(location.search)
const file = name => {
  const csv = 'region,amount\r\n' + name + ',' + ({North:4800, South:3440}[name] || 0) + '\r\n'
  return '<a class="action" download="' + name + '.csv" href="data:text/csv,' + encodeURIComponent(csv) + '">' + name + ' CSV</a>'
}
function toolbar(names, viewer) {
  const review = '<a class="action primary" href="#review">Review</a>'
  if (viewer || !names.length) return review
  if (names.length === 1) return file(names[0]) + review
  return `<button class="action" popovertarget="downloads">Downloads <span aria-hidden="true">▾</span></button>
    <div id="downloads" popover></div>` + review
}
const archive = query.has('archive')
if (archive) document.querySelector('h1').textContent = 'Archive'
const names = archive ? reports.slice(0,1) : reports
document.querySelector('#tools').innerHTML = toolbar(names, query.has('viewer'))
const downloads = document.querySelector('#downloads')
downloads?.addEventListener('beforetoggle', () => {
  downloads.innerHTML = names.map(file).join('')
}, { once:true })
downloads?.addEventListener('click', event => {
  if (event.target.closest('a')) downloads.hidePopover()
})
