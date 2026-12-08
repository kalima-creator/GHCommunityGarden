/*
  EVENTS — edit this file to change the calendar.

  Recurring events repeat every month in SEASON_MONTHS.
    week: 1 = first, 2 = second, 3 = third, 4 = fourth
    weekday: 0 = Sunday, 1 = Monday ... 6 = Saturday
  One-off events (like tutorials) go in ONE_OFF_EVENTS with a date "YYYY-MM-DD".
*/
window.GARDEN_EVENTS = {
  SEASON_YEAR: 2027,
  SEASON_MONTHS: [3, 4, 5, 6, 7, 8, 9, 10], // March through October

  RECURRING: [
    {
      id: "potluck",
      type: "potluck",
      title: "Community Potluck",
      week: 1,
      weekday: 0,
      start: "17:30",
      end: "",
      place: "Spinnaker Ridge Clubhouse (colder days) or the garden (summer)",
      note: "Bring a dish to share. Members, families and curious neighbors welcome."
    },
    {
      id: "cleanup",
      type: "cleanup",
      title: "Member Cleanup Garden Party",
      week: 3,
      weekday: 6,
      start: "09:00",
      end: "12:00",
      place: "The garden at Wilkinson Farm",
      note: "Weeding, compost, paths and common spaces. Bring gloves and water."
    }
  ],

  // Example tutorials for the proof of concept. Replace with real dates.
  ONE_OFF_EVENTS: [
    {
      type: "tutorial",
      title: "Tutorial (example): Starting seeds in the greenhouse",
      date: "2027-03-13",
      start: "10:00",
      end: "11:30",
      place: "Wilkinson Farm greenhouse",
      note: "Example entry. Edit or remove in assets/js/events.js."
    },
    {
      type: "tutorial",
      title: "Tutorial (example): Fall cover crops and mulching",
      date: "2027-09-25",
      start: "10:00",
      end: "11:30",
      place: "The garden at Wilkinson Farm",
      note: "Example entry. Edit or remove in assets/js/events.js."
    }
  ]
};
