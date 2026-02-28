const NUM_PILOTS = 10;
const DAYS_IN_MONTH = 30; // Assuming a 30-day month for standard representation
const WORK_DAYS = 20;
const STANDBY_DAYS = 4;
const OFF_DAYS = DAYS_IN_MONTH - WORK_DAYS - STANDBY_DAYS; // 6 days

// Pilot names for realism
const PILOT_NAMES = [
    "Capt. James T", "Capt. Sarah C", "FO. Michael R", "FO. Emma W", 
    "Capt. Robert K", "FO. Lisa M", "Capt. David L", "FO. John S", 
    "Capt. William B", "FO. Emily H"
];

document.addEventListener("DOMContentLoaded", () => {
    generateRoster();

    document.getElementById("generateBtn").addEventListener("click", () => {
        // Add minimal rotation animation on click
        const svg = document.querySelector("#generateBtn svg");
        svg.style.transition = "transform 0.5s ease";
        svg.style.transform = `rotate(180deg)`;
        
        setTimeout(() => {
            svg.style.transition = "none";
            svg.style.transform = `rotate(0deg)`;
            generateRoster();
        }, 300);
    });
});

function generateRoster() {
    let totalRosterHours = 0;
    const rosterData = [];

    for (let i = 0; i < NUM_PILOTS; i++) {
        const schedule = buildPilotSchedule();
        let monthHours = 0;
        
        // Assign hours to work days
        const detailedSchedule = schedule.map(day => {
            if (day === 'W') {
                // Random shift between 6 and 10 hours
                const hours = Math.floor(Math.random() * 5) + 6; 
                monthHours += hours;
                return { type: 'W', hours: hours };
            } else if (day === 'S') {
                return { type: 'S', hours: 0 };
            } else {
                return { type: 'O', hours: 0 };
            }
        });

        totalRosterHours += monthHours;

        rosterData.push({
            name: PILOT_NAMES[i],
            schedule: detailedSchedule,
            totalHours: monthHours
        });
    }

    renderRoster(rosterData);
    document.getElementById('totalHoursEl').innerText = totalRosterHours + "h";
}

function buildPilotSchedule() {
    // We need 20 'W', 4 'S', 6 'O'
    const schedule = [];
    for(let i=0; i<WORK_DAYS; i++) schedule.push('W');
    for(let i=0; i<STANDBY_DAYS; i++) schedule.push('S');
    for(let i=0; i<OFF_DAYS; i++) schedule.push('O');

    // Shuffle the array (Fisher-Yates)
    for (let i = schedule.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [schedule[i], schedule[j]] = [schedule[j], schedule[i]];
    }

    return schedule;
}

function renderRoster(rosterData) {
    const thead = document.getElementById("rosterHead");
    const tbody = document.getElementById("rosterBody");

    thead.innerHTML = "";
    tbody.innerHTML = "";

    // Header Row
    const headerRow = document.createElement("tr");
    const pilotTh = document.createElement("th");
    pilotTh.className = "pilot-col";
    pilotTh.innerText = "Pilot Name";
    headerRow.appendChild(pilotTh);

    for (let d = 1; d <= DAYS_IN_MONTH; d++) {
        const th = document.createElement("th");
        th.innerText = `Day ${d}`;
        headerRow.appendChild(th);
    }
    
    // Total Hours Column Header
    const totalTh = document.createElement("th");
    totalTh.innerText = "Hours";
    headerRow.appendChild(totalTh);

    thead.appendChild(headerRow);

    // Body Rows
    rosterData.forEach((pilot, index) => {
        const tr = document.createElement("tr");
        tr.style.animationDelay = `${index * 0.05}s`;
        tr.className = "fade-in";
        
        const nameTd = document.createElement("td");
        nameTd.className = "pilot-col";
        nameTd.innerText = pilot.name;
        tr.appendChild(nameTd);

        pilot.schedule.forEach(day => {
            const td = document.createElement("td");
            const statusDiv = document.createElement("div");
            statusDiv.className = `status status-${day.type}`;
            
            if (day.type === 'W') {
                statusDiv.innerHTML = `W<span class="shift-hours">${day.hours}h</span>`;
            } else {
                statusDiv.innerText = day.type;
            }
            
            td.appendChild(statusDiv);
            tr.appendChild(td);
        });

        const totalTd = document.createElement("td");
        totalTd.innerHTML = `<strong>${pilot.totalHours}</strong>`;
        tr.appendChild(totalTd);

        tbody.appendChild(tr);
    });
}
