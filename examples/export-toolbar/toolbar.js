const reports = ['North','South','East','West','Central']
const query = new URLSearchParams(location.search)
const file = name => {
  const csv = 'region,amount\r\n' + name + ',' + ({North:4800, South:3440}[name] || 0) + '\r\n'
  return '<a class="action" download="' + name + '.csv" href="data:text/csv,' + encodeURIComponent(csv) + '">' + name + ' CSV</a>'
}
function toolbar(names, viewer) {
  return (viewer ? '' : names.map(file).join('')) + '<a class="action primary" href="#review">Review</a>'
}
const archive = query.has('archive')
if (archive) document.querySelector('h1').textContent = 'Archive'
document.querySelector('#tools').innerHTML = toolbar(archive ? reports.slice(0,1) : reports, query.has('viewer'))
