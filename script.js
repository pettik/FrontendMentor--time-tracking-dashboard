const periods = {
  daily: { label: 'Daily', previous: 'Yesterday' },
  weekly: { label: 'Weekly', previous: 'Last Week' },
  monthly: { label: 'Monthly', previous: 'Last Month' },
};

const timeframeButtons = document.querySelectorAll('[data-timeframe]');
const detailButtons = document.querySelectorAll('[data-details]');
const cards = document.querySelectorAll('[data-activity]');
const reportStatus = document.querySelector('#report-status');
const dialog = document.querySelector('.activity-dialog');
const detailsTitle = document.querySelector('#details-title');
const detailsBody = document.querySelector('#details-body');

const formatHours = (hours) => `${hours}${hours === 1 ? 'hr' : 'hrs'}`;
const activityKey = (title) => title.toLowerCase().replaceAll(' ', '-');

let activities = new Map();
let activeTimeframe = 'weekly';

function renderReport(timeframe, announce = true) {
  for (const card of cards) {
    const { current, previous } = activities.get(card.dataset.activity).timeframes[timeframe];
    card.querySelector('.activity__current').textContent = formatHours(current);
    card.querySelector('.activity__previous').textContent = `${periods[timeframe].previous} - ${formatHours(previous)}`;
  }

  for (const button of timeframeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.timeframe === timeframe));
  }

  activeTimeframe = timeframe;

  if (announce) {
    reportStatus.textContent = `${periods[timeframe].label} report for Jeremy Robson is now displayed.`;
  }
}

function showDetails(key) {
  const activity = activities.get(key);
  detailsTitle.textContent = activity.title;
  detailsBody.replaceChildren();

  for (const [timeframe, period] of Object.entries(periods)) {
    const row = document.createElement('tr');
    const label = document.createElement('th');
    label.scope = 'row';
    label.textContent = period.label;
    row.append(label);

    for (const hours of [activity.timeframes[timeframe].current, activity.timeframes[timeframe].previous]) {
      const cell = document.createElement('td');
      cell.textContent = formatHours(hours);
      row.append(cell);
    }

    detailsBody.append(row);
  }

  dialog.showModal();
}

for (const button of timeframeButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.timeframe !== activeTimeframe) {
      renderReport(button.dataset.timeframe);
    }
  });
}

for (const button of detailButtons) {
  button.addEventListener('click', () => showDetails(button.dataset.details));
}

async function loadActivities() {
  try {
    const response = await fetch('./data.json');

    if (!response.ok) {
      throw new Error(`Activity request failed: ${response.status}`);
    }

    const data = await response.json();
    activities = new Map(data.map((activity) => [activityKey(activity.title), activity]));
    renderReport(activeTimeframe, false);

    for (const button of [...timeframeButtons, ...detailButtons]) {
      button.disabled = false;
    }
  } catch (error) {
    document.querySelector('#load-error').hidden = false;
    console.error('Unable to load activity data.', error);
  }
}

loadActivities();
