// Grab all three filter buttons:
const filterBtns = document.querySelectorAll('.filter-btn');
// Grab all six activity cards:
const activityCards = document.querySelectorAll('.activity-card');

// Track which period is currently selected:
let currentPeriod = 'weekly';

// LOAD DATA:
// async means this function is allowed to use await inside it.
// fetch() reads the data.json file — await pauses until the file is ready.
// .json() converts the raw file into a JavaScript array we can work with.
async function loadData() {
  const response = await fetch('data.json');
  const data = await response.json();
  updateCards(data, currentPeriod);
}

// UPDATE CARDS:
// Runs every time the period changes or the page first loads.
// Loops through each activity card and fills in the right numbers.
function updateCards(data, period) {
  activityCards.forEach(card => {

// Read the data-activity attribute from the card:
    const activityName = card.dataset.activity;

// Search the JSON array for the entry that matches this card.
// .toLowerCase().replace() converts "Self Care" to "self-care" to match our data-activity value.
    const match = data.find(item => item.title.toLowerCase().replace(' ', '-') === activityName);

// If no match is found, skip this card and move to the next.
    if (!match) return;

// Pull the current and previous hours for the selected period.
    const current = match.timeframes[period].current;
    const previous = match.timeframes[period].previous;

// Map each period to the right label for the previous hours line.
    const periodLabel = {
      daily: 'Yesterday',
      weekly: 'Last Week',
      monthly: 'Last Month'
    };

// Write the current hours into the card.
// Backticks let us embed variables directly into the string using ${}.
    card.querySelector('.activity-card__current').textContent = `${current}hrs`;

// Write the previous hours into the card with the right label.
    card.querySelector('.activity-card__previous').textContent = `${periodLabel[period]} - ${previous}hrs`;
  });
}

// FILTER BUTTON CLICKS:
// Loop through every button and attach a click listener to each one.
  filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {

// Remove active from all buttons first.
    filterBtns.forEach(b => b.classList.remove('active'));

// Add active to the button that was clicked.
// "this" refers to the specific button that triggered the click.
    this.classList.add('active');

// Update currentPeriod to match this button's data-period attribute.
    currentPeriod = this.dataset.period;

// Fetch the data again and update all cards with the new period.
    fetch('data.json')
      .then(res => res.json())
      .then(data => updateCards(data, currentPeriod));
  });
});

// KICK EVERYTHING OFF.
// This runs when the page loads and triggers the whole chain.
loadData();