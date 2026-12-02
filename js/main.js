/* =========================================================
   Builds the tables, charts and stats from js/data.js.
   You shouldn't need to edit this file to change the data.
   ========================================================= */

/* ---------- Helpers ---------- */

// "11:20 PM" -> minutes after noon (so 12:06 AM sorts after 11:59 PM).
function bedtimeToMinutes(time) {
  const [, h, m, ampm] = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  let mins = (Number(h) % 12) * 60 + Number(m);
  if (ampm.toUpperCase() === "AM") mins += 12 * 60;
  return mins;
}

// minutes after noon -> "11:30 PM"
function minutesToClock(mins) {
  const total = ((mins + 12 * 60) % (24 * 60) + 24 * 60) % (24 * 60);
  const h24 = Math.floor(total / 60);
  const m = Math.round(total % 60);
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

// "8:55" -> 8.9167 hours
function sleptToHours(str) {
  const [h, m] = str.split(":").map(Number);
  return h + m / 60;
}

// 9.03 -> "9 h 2 min"
function hoursToText(hours) {
  let h = Math.floor(hours);
  let m = Math.round((hours - h) * 60);
  if (m === 60) { h += 1; m = 0; }
  return `${h} h ${m} min`;
}

const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const shortDate = (d) => d.replace(/^\w{3}\s+/, ""); // "Sun Nov 1" -> "Nov 1"

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ---------- Derived data ---------- */

const bedtimeTarget = bedtimeToMinutes(TARGETS.bedtime);

const sleepRows = sleepData.map((n) => {
  const hours = sleptToHours(n.slept);
  const bedMins = bedtimeToMinutes(n.bedtime);
  return {
    ...n,
    hours,
    bedMins,
    metBedtime: bedMins <= bedtimeTarget,
    metHours: hours >= TARGETS.sleepHours,
  };
});

/* ---------- Stats ---------- */

const totalStudy = sum(studyData.map((d) => d.minutes));
const totalDistracted = sum(studyData.map((d) => d.distracted));
const zeroDays = studyData.filter((d) => d.distracted === 0).length;

setText("stat-total-study", totalStudy.toLocaleString());
setText("stat-total-distracted", totalDistracted.toLocaleString());
setText("stat-zero-days", zeroDays);
setText("stat-zero-days-of", `of ${studyData.length} days`);

const avgSleep = sum(sleepRows.map((r) => r.hours)) / sleepRows.length;
const nightsBedtime = sleepRows.filter((r) => r.metBedtime).length;
const nightsHours = sleepRows.filter((r) => r.metHours).length;

setText("stat-avg-sleep", hoursToText(avgSleep));
setText("stat-avg-sleep-sub", `${avgSleep.toFixed(1)} hours per night`);
setText("stat-nights-bedtime", nightsBedtime);
setText("stat-nights-bedtime-of", `of ${sleepRows.length} nights`);
setText("stat-nights-hours", nightsHours);
setText("stat-nights-hours-of", `of ${sleepRows.length} nights`);

// Target labels used in headings / legends
document.querySelectorAll("[data-target-study]").forEach((el) => (el.textContent = TARGETS.studyMinutes));
document.querySelectorAll("[data-target-sleep]").forEach((el) => (el.textContent = TARGETS.sleepHours));
document.querySelectorAll("[data-target-bedtime]").forEach((el) => (el.textContent = TARGETS.bedtime));

/* ---------- Tables ---------- */

const studyBody = document.querySelector("#study-table tbody");
studyData.forEach((d) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${d.date}</td>
    <td>${d.start}</td>
    <td>${d.end}</td>
    <td class="num">${d.minutes}</td>
    <td class="num">${d.distracted}</td>`;
  studyBody.appendChild(tr);
});

const badge = (met, text) =>
  `<span class="badge ${met ? "met" : "missed"}" title="${met ? "Met target" : "Missed target"}">
     <span aria-hidden="true">${met ? "✓" : "✗"}</span> ${text}
     <span class="sr-only">${met ? "(met target)" : "(missed target)"}</span>
   </span>`;

const sleepBody = document.querySelector("#sleep-table tbody");
sleepRows.forEach((r) => {
  const tr = document.createElement("tr");
  if (r.metBedtime && r.metHours) tr.classList.add("row-met");
  tr.innerHTML = `
    <td class="num">${r.night}</td>
    <td>${badge(r.metBedtime, r.bedtime)}</td>
    <td>${r.wake}</td>
    <td>${badge(r.metHours, r.slept)}</td>`;
  sleepBody.appendChild(tr);
});

/* ---------- Charts ---------- */

const COLORS = {
  blue: "#257de0",
  orange: "#f47230",
  violet: "#6a4ce2",
  target: "#191919",
  ink: "#191919",
  inkSoft: "#666666",
  grid: "#e7e7e7",
};

Chart.defaults.font.family =
  'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
Chart.defaults.font.size = 12;
Chart.defaults.color = COLORS.inkSoft;
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.boxHeight = 8;
Chart.defaults.plugins.tooltip.backgroundColor = "#191919";
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.interaction.mode = "index";
Chart.defaults.interaction.intersect = false;

const gridScale = (extra = {}) => ({
  grid: { color: COLORS.grid, drawTicks: false },
  border: { display: false },
  ticks: { padding: 8 },
  ...extra,
});

// A flat dashed line used as a goal/target line.
const targetLine = (label, value, count) => ({
  type: "line",
  label,
  data: Array(count).fill(value),
  borderColor: COLORS.target,
  borderWidth: 2,
  borderDash: [6, 5],
  pointRadius: 0,
  pointHoverRadius: 0,
  pointStyle: "line",
  fill: false,
  order: 0,
});

const studyLabels = studyData.map((d) => shortDate(d.date));
const sleepLabels = sleepRows.map((r) => `Night ${r.night}`);

// 1) Minutes studied per day, with goal line
new Chart(document.getElementById("chart-study-minutes"), {
  type: "bar",
  data: {
    labels: studyLabels,
    datasets: [
      {
        label: "Minutes studied",
        data: studyData.map((d) => d.minutes),
        backgroundColor: COLORS.blue,
        borderRadius: { topLeft: 4, topRight: 4 },
        borderSkipped: "bottom",
        maxBarThickness: 28,
        pointStyle: "rectRounded",
        order: 1,
      },
      targetLine(`${TARGETS.studyMinutes}-minute goal`, TARGETS.studyMinutes, studyData.length),
    ],
  },
  options: {
    scales: {
      x: { grid: { display: false }, border: { color: COLORS.grid } },
      y: gridScale({
        beginAtZero: true,
        suggestedMax: Math.max(...studyData.map((d) => d.minutes)) + 10,
        title: { display: true, text: "Minutes" },
      }),
    },
    plugins: {
      tooltip: {
        callbacks: {
          title: (items) => studyData[items[0].dataIndex].date,
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y} min`,
        },
      },
    },
  },
});

// 2) Distracted minutes per day
new Chart(document.getElementById("chart-distracted"), {
  type: "line",
  data: {
    labels: studyLabels,
    datasets: [
      {
        label: "Distracted minutes",
        data: studyData.map((d) => d.distracted),
        borderColor: COLORS.orange,
        backgroundColor: COLORS.orange,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        cubicInterpolationMode: "monotone",
      },
    ],
  },
  options: {
    scales: {
      x: { grid: { display: false }, border: { color: COLORS.grid } },
      y: gridScale({
        beginAtZero: true,
        ticks: { padding: 8, precision: 0 },
        suggestedMax: Math.max(...studyData.map((d) => d.distracted)) + 2,
        title: { display: true, text: "Minutes" },
      }),
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items) => studyData[items[0].dataIndex].date,
          label: (ctx) => `Distracted: ${ctx.parsed.y} min`,
        },
      },
    },
  },
});

// 3) Hours slept per night, with goal line
new Chart(document.getElementById("chart-sleep-hours"), {
  type: "bar",
  data: {
    labels: sleepRows.map((r) => r.night),
    datasets: [
      {
        label: "Hours slept",
        data: sleepRows.map((r) => +r.hours.toFixed(2)),
        backgroundColor: COLORS.blue,
        borderRadius: { topLeft: 4, topRight: 4 },
        borderSkipped: "bottom",
        maxBarThickness: 28,
        pointStyle: "rectRounded",
        order: 1,
      },
      targetLine(`${TARGETS.sleepHours}-hour goal`, TARGETS.sleepHours, sleepRows.length),
    ],
  },
  options: {
    scales: {
      x: {
        grid: { display: false },
        border: { color: COLORS.grid },
        title: { display: true, text: "Night" },
      },
      y: gridScale({
        beginAtZero: true,
        suggestedMax: 12,
        title: { display: true, text: "Hours" },
      }),
    },
    plugins: {
      tooltip: {
        callbacks: {
          title: (items) => sleepLabels[items[0].dataIndex],
          label: (ctx) =>
            ctx.datasetIndex === 0
              ? `Hours slept: ${sleepRows[ctx.dataIndex].slept}`
              : `${ctx.dataset.label}`,
        },
      },
    },
  },
});

// 4) Bedtimes per night, with 11:30 PM line
const bedMinsAll = sleepRows.map((r) => r.bedMins).concat(bedtimeTarget);
const bedMin = Math.floor((Math.min(...bedMinsAll) - 15) / 30) * 30;
const bedMax = Math.ceil((Math.max(...bedMinsAll) + 15) / 30) * 30;

new Chart(document.getElementById("chart-bedtimes"), {
  type: "line",
  data: {
    labels: sleepRows.map((r) => r.night),
    datasets: [
      {
        label: "Bedtime",
        data: sleepRows.map((r) => r.bedMins),
        borderColor: COLORS.violet,
        backgroundColor: COLORS.violet,
        borderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        cubicInterpolationMode: "monotone",
        order: 1,
      },
      targetLine(`${TARGETS.bedtime} goal`, bedtimeTarget, sleepRows.length),
    ],
  },
  options: {
    scales: {
      x: {
        grid: { display: false },
        border: { color: COLORS.grid },
        title: { display: true, text: "Night" },
      },
      y: gridScale({
        min: bedMin,
        max: bedMax,
        ticks: { padding: 8, stepSize: 30, callback: (v) => minutesToClock(v) },
        title: { display: true, text: "Time in bed" },
      }),
    },
    plugins: {
      tooltip: {
        callbacks: {
          title: (items) => sleepLabels[items[0].dataIndex],
          label: (ctx) =>
            ctx.datasetIndex === 0
              ? `Bedtime: ${sleepRows[ctx.dataIndex].bedtime}`
              : `${ctx.dataset.label}`,
        },
      },
    },
  },
});

/* ---------- Nav: active link + mobile menu ---------- */

const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => observer.observe(s));

const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
navLinks.forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

