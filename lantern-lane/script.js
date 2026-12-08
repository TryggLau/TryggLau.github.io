{
  // Opening hours by weekday, 0 = Sunday. [open, close] in 24-hour time.
  const hours = [[7, 14], [6, 20], [6, 20], [6, 20], [6, 20], [6, 21], [6, 21]];
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const fmt = h => (h > 12 ? h - 12 : h) + (h >= 12 ? ' PM' : ' AM');
  const now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, t = hours[d];

  const list = document.getElementById('hours');
  if (list) {
    list.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i =>
      `<div class="hours-row${i === d ? ' today' : ''}"><strong>${names[i]}${i === d ? ' (today)' : ''}</strong><span>${fmt(hours[i][0])} to ${fmt(hours[i][1])}</span></div>`
    ).join('');
  }

  const box = document.getElementById('open-box');
  if (box) {
    const title = box.querySelector('strong span:last-child'), text = box.querySelector('.when');
    if (h >= t[0] && h < t[1]) {
      title.textContent = 'Open now';
      text.textContent = 'Until ' + fmt(t[1]) + ' today';
    } else {
      box.classList.add('closed');
      title.textContent = 'Closed right now';
      text.textContent = h < t[0] ? 'Opens today at ' + fmt(t[0]) : 'Opens tomorrow at ' + fmt(hours[(d + 1) % 7][0]);
    }
  }
}
