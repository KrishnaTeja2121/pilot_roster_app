# AeroSync | Pilot Roster Application

![AeroSync Dashboard](docs/preview_dashboard.png)

A sleek, premium web application built to intelligently manage and schedule a roster of 10 pilots over a standard 30-day month. Built with vanilla HTML, modern CSS, and vanilla JavaScript, it generates compliant schedules that strictly adhere to shift-hour limits and working-day constraints.

## Features & Constraints Implemented
The application automatically generates a randomized (yet strictly compliant) monthly roster for 10 realistic pilots based on the following business rules:

1. **Fixed Fleet Size**: Exactly 10 pilots are managed.
2. **Work Days (W)**: Exactly 20 working days per pilot.
3. **Standby Days (S)**: Exactly 4 stand-by days per pilot (used for emergency pull-ins or sick leave coverage).
4. **Off Days (O)**: The remaining 6 days are assigned as completely off.
5. **Shift Hour Limits**: On working days, transport to-and-from the airport and actual flight hours are computed into a shift. **No shift exceeds 10 hours** per day (shifts vary randomly between 6h and 10h).

## Dynamic UI Features
- **Total Work Hours Tracking**: Calculates the sum total of all work hours assigned for the month across the fleet.
- **Glassmorphism Design**: Features a premium dark-mode aesthetic with interactive hover micro-animations and custom gradients.
- **On-Demand Generation**: Click the **Regenerate Roster** button to completely re-shuffle the board and verify the logic continually adheres to all constraints!

![AeroSync Table View](docs/preview_table.png)

## Tech Stack
- **HTML5** & **Vanilla CSS**: Employs CSS variables, flexbox, CSS grids, and modern typography (`Inter`). 
- **Vanilla JavaScript (ES6)**: No frameworks or heavy libraries. Uses modular algorithms for roster randomization and dynamic DOM rendering.

## How to Run it Locally
Because the application is built using pure, vanilla web technologies, you don't need `npm` or explicit build tools!

1. Clone the repository:
   ```bash
   git clone https://github.com/KrishnaTeja2121/pilot_roster_app.git
   cd pilot_roster_app
   ```
2. Open `index.html` directly in your browser.
   *(Alternatively, run a simple local server if you wish to serve it: `python -m http.server 3000` and visit `http://localhost:3000`)*

## Compliance Algorithm
The script under `app.js` uses a Fisher-Yates shuffle to guarantee exactly 20 W's, 4 S's, and 6 O's per pilot, and bounds the Math.random logic between 6 and 10 for hour generation.
