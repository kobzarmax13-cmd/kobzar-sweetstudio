const cakes = ['Pearls & Gold', 'Blue Racer', 'Tea for Three', 'Watermelon Surprise']
const labels = {copy: 'Copy message', manual: 'Copy the selected text', done: 'Copied ✓'}
function orderText({date, people, design, notes}) {
  const occasion = new Intl.DateTimeFormat('en-CA', {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(date))
  return [
    'Hi! I’d like to order a cake for ' + occasion + '.',
    'Number of guests: ' + people,
    'Design: ' + design,
    notes,
    'Are you available that day? Could you give me a price estimate?'
  ].filter(Boolean).join('\n')
}
