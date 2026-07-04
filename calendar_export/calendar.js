"use strict";

const getElement = selector => document.querySelector(selector);

// Current date
const today = new Date();
const currentMonth = today.getMonth();
const currentYear = today.getFullYear();
const currentDate = today.getDate();

// Month names
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Display month and year
getElement("#month_year").textContent =
    `${months[currentMonth]} ${currentYear}`;

// Get calendar table
const calendar = getElement("#calendar");

// First day of the month (0 = Sunday)
const firstDay = new Date(currentYear, currentMonth, 1).getDay();

// Number of days in the month
const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

let date = 1;

// Create up to 6 weeks
for (let week = 0; week < 6; week++) {

    const row = document.createElement("tr");

    for (let day = 0; day < 7; day++) {

        const cell = document.createElement("td");

        if (week === 0 && day < firstDay) {
            // Empty cells before first day
            cell.textContent = "";
        }
        else if (date > daysInMonth) {
            // Empty cells after last day
            cell.textContent = "";
        }
        else {
            cell.textContent = date;

            // Highlight today's date
            if (
                date === currentDate &&
                currentMonth === today.getMonth() &&
                currentYear === today.getFullYear()
            ) {
                cell.classList.add("today");
            }

            date++;
        }

        row.appendChild(cell);
    }

    calendar.appendChild(row);

    // Stop once all dates have been added
    if (date > daysInMonth) {
        break;
    }
}
