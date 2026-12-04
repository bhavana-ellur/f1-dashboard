F1 Analytics Dashboard

![alt text](image-1.png)

A Formula One analytics dashboard built with React. It combines live data from three REST APIs (standings, race schedules, weather and telemetry), predicts race outcomes with a weighted statistical model, and simulates pit strategy using live weather data.

Live demo: https://f1-dashboard-gamma-azure.vercel.app

<!-- Add a screenshot here: drag an image into this file on GitHub, or use ![Dashboard](image.png) -->
Features
Driver and constructor standings with team and driver cards
Race calendar and track details
Weather for race weekends
Lap-time comparison and telemetry charts (Recharts)
Pit-strategy simulation: a rules-based engine that uses live weather data
Race prediction: a weighted statistical model for race outcomes
Responsive layout that works on phones and desktops
Tech Stack

React, Vite, Tailwind CSS, Recharts, REST APIs, Vitest (unit tests), Playwright (end-to-end tests), GitHub Actions (CI), Vercel (deployment)

Getting Started
bash
git clone https://github.com/bhavana-ellur/f1-dashboard.git
cd f1-dashboard
npm install
npm run dev

Then open the local address shown in the terminal.

Testing

The project has two kinds of automated tests.

Unit tests (Vitest) cover the strategy logic:

bash
npm test

End-to-end tests (Playwright) open the live dashboard in a real browser and check that it works. There are 16 tests, covering:

the home page loading without errors
the team cards showing
the app not crashing when the external APIs fail
the mobile layout having no horizontal scrolling
every one of the 11 navigation pages opening without errors
bash
npm run test:e2e
npx playwright show-report   # opens the HTML test report

The end-to-end tests also run automatically on every push through GitHub Actions (see the Actions tab).

What I Learned
Writing end-to-end tests with Playwright, including mocking failed network calls
Setting up CI with GitHub Actions
The mobile layout test caught a real bug: a fixed two-column grid that overflowed phone screens. I fixed it with a responsive Tailwind grid.