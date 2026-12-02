/* =========================================================
   ALL TRACKING DATA LIVES HERE.
   Edit these arrays and every table, chart and stat on the
   site updates automatically. Stats are calculated from
   this data in main.js — nothing is typed in by hand.
   ========================================================= */

/* ---------- Goal targets ---------- */
const TARGETS = {
  studyMinutes: 45,     // minimum minutes per study session
  sleepHours: 7.5,      // minimum hours of sleep per night
  bedtime: "11:30 PM",  // in bed with phone off by this time
};

/* ---------- Strategy 1: study sessions ----------
   date, start, end, minutes studied, distracted minutes
   (phone in another room every day) */
const studyData = [
  { date: "Sun Nov 1",  start: "10:30 AM", end: "11:30 AM", minutes: 60, distracted: 3 },
  { date: "Mon Nov 2",  start: "4:00 PM",  end: "4:45 PM",  minutes: 45, distracted: 0 },
  { date: "Tue Nov 3",  start: "1:00 PM",  end: "1:45 PM",  minutes: 45, distracted: 2 },
  { date: "Wed Nov 4",  start: "9:00 AM",  end: "9:45 AM",  minutes: 45, distracted: 5 },
  { date: "Thu Nov 5",  start: "12:00 PM", end: "1:00 PM",  minutes: 60, distracted: 0 },
  { date: "Fri Nov 6",  start: "11:30 AM", end: "12:00 PM", minutes: 30, distracted: 0 },
  { date: "Sat Nov 7",  start: "10:00 AM", end: "10:45 AM", minutes: 45, distracted: 0 },
  { date: "Sun Nov 8",  start: "1:00 PM",  end: "2:00 PM",  minutes: 60, distracted: 3 },
  { date: "Mon Nov 9",  start: "12:15 PM", end: "1:00 PM",  minutes: 45, distracted: 2 },
  { date: "Tue Nov 10", start: "6:00 PM",  end: "6:45 PM",  minutes: 45, distracted: 0 },
  { date: "Wed Nov 11", start: "3:00 PM",  end: "3:45 PM",  minutes: 45, distracted: 0 },
  { date: "Thu Nov 12", start: "11:00 AM", end: "11:45 AM", minutes: 45, distracted: 5 },
  { date: "Fri Nov 13", start: "2:45 PM",  end: "3:30 PM",  minutes: 45, distracted: 0 },
  { date: "Sat Nov 14", start: "2:00 PM",  end: "3:00 PM",  minutes: 60, distracted: 10 },
];

/* ---------- Strategy 2: sleep (from WHOOP) ----------
   night, bedtime, wake time, hours slept ("h:mm") */
const sleepData = [
  { night: 1,  bedtime: "11:20 PM", wake: "10:06 AM", slept: "8:55" },
  { night: 2,  bedtime: "11:50 PM", wake: "7:12 AM",  slept: "7:01" },
  { night: 3,  bedtime: "10:56 PM", wake: "7:11 AM",  slept: "7:58" },
  { night: 4,  bedtime: "7:47 PM",  wake: "9:10 AM",  slept: "11:47" },
  { night: 5,  bedtime: "11:14 PM", wake: "9:48 AM",  slept: "9:21" },
  { night: 6,  bedtime: "11:47 PM", wake: "8:54 AM",  slept: "8:37" },
  { night: 7,  bedtime: "11:03 PM", wake: "11:11 AM", slept: "9:25" },
  { night: 8,  bedtime: "11:56 PM", wake: "8:41 AM",  slept: "8:25" },
  { night: 9,  bedtime: "11:29 PM", wake: "8:49 AM",  slept: "9:07" },
  { night: 10, bedtime: "11:13 PM", wake: "8:12 AM",  slept: "7:54" },
  { night: 11, bedtime: "11:27 PM", wake: "8:53 AM",  slept: "9:07" },
  { night: 12, bedtime: "10:41 PM", wake: "9:57 AM",  slept: "10:25" },
  { night: 13, bedtime: "11:22 PM", wake: "9:41 AM",  slept: "9:34" },
  { night: 14, bedtime: "12:06 AM", wake: "9:41 AM",  slept: "8:46" },
];
