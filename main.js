const themeButton = document.querySelector('.theme')
const page = document.documentElement

function showTheme() {
  const night = page.dataset.theme === 'night'
  themeButton.setAttribute('aria-pressed', String(night))
  themeButton.title = night ? 'Switch to day mode' : 'Switch to night mode'
  document.querySelector('meta[name="theme-color"]').content = night ? '#15212b' : '#fafbf7'
}

showTheme()
themeButton.hidden = false
themeButton.addEventListener('click', () => {
  page.dataset.theme = page.dataset.theme === 'night' ? 'day' : 'night'
  showTheme()
  try { localStorage.setItem('theme', page.dataset.theme) } catch {}
})

const localTime = document.querySelector('.local time')
const singapore = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit'
})

function updateClock() {
  localTime.textContent = singapore.format(new Date())
  setTimeout(updateClock, 60000 - Date.now() % 60000)
}

updateClock()
localTime.parentElement.hidden = false

// One small encounter for each face of the die.
const encounters = [
  'Critical miss! You trip over the dungeon map and fall through a secret door.',
  'Your echo comes back with a different accent. It asks for directions.',
  'The innkeeper hands you a key. It fits the piano.',
  'A goblin challenges you to a tiebreak. The loser has to guard the bridge.',
  'The librarian accepts a whispered secret in place of a library card.',
  'A dragon wants to join your basketball team. The gym has a low ceiling.',
  'Your translation spell works on thunder. A storm is looking for its dog.',
  'The tavern’s last empty chair pulls itself over to your table.',
  'A tiny knight in a bottle challenges you to single combat. Pick a spoon.',
  'A talking door asks for the password. It wants you to help it choose one.',
  'A fox sells you a map of shortcuts. One leads back to yesterday.',
  'The village bell rings underwater. All the fish line up for school.',
  'Your tennis ball flies over the castle wall. Someone serves it back.',
  'A bard samples your footsteps. By sunset the whole town knows the beat.',
  'The stars rearrange themselves into a question mark. The sky is listening.',
  'A mimic tries to copy your voice. You two end up singing a duet.',
  'You persuade the final boss to take a day off. Where do you go together?',
  'A paper boat unfolds into a full-sized ship. You get to name it.',
  'The cartographer hands you a pen. Anything you draw becomes a new island.',
  'Natural 20! The game master slides the map across the table. You decide what lies beyond its edges.'
]
const roll = document.querySelector('.roll')
const result = document.querySelector('.encounter')
roll.hidden = false
roll.addEventListener('click', () => {
  const value = Math.floor(Math.random() * encounters.length) + 1
  const score = document.createElement('strong')
  score.textContent = 'You rolled ' + value + '.'
  result.classList.toggle('critical', value === 1 || value === 20)
  result.replaceChildren(score, ' ' + encounters[value - 1])
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    roll.querySelector('svg').animate([
      { transform: 'translateY(0) rotate(0)' },
      { transform: 'translateY(-9px) rotate(155deg)' },
      { transform: 'translateY(0) rotate(360deg)' }
    ], { duration: 370, easing: 'ease-out' })
  }
})
