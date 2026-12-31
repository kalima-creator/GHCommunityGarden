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

  // Add tutorials and other one-off events here, one block per event, like this:
  // {
  //   type: "tutorial",
  //   title: "Name of the tutorial",
  //   date: "2027-03-13",
  //   start: "10:00",
  //   end: "11:30",
  //   place: "Wilkinson Farm greenhouse",
  //   note: "A short description."
  // },
  // Leave start and end as "" if the time isn't known yet.
  ONE_OFF_EVENTS: [
    {
      type: "board",
      title: "Board Meeting",
      date: "2027-01-09",
      start: "",
      end: "",
      place: "",
      note: "Time and place to be announced."
    }
  ]
};
