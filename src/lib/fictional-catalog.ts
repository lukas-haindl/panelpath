import type { Character, ComicIssue, StoryArc, Team } from "./reading-guide";

export const characters: readonly Character[] = [
  { id: "mira-vale", name: "Mira Vale" },
  { id: "oren-flint", name: "Oren Flint" },
  { id: "ren-iko", name: "Ren Iko" },
];

export const teams: readonly Team[] = [
  { id: "relay-crew", name: "Relay Crew" },
  { id: "night-shift", name: "Night Shift" },
];

export const storyArcs: readonly StoryArc[] = [
  { id: "city-in-orbit", name: "A City in Orbit" },
  { id: "signal-lost", name: "Signal Lost" },
  { id: "after-the-blackout", name: "After the Blackout" },
];

export const comicCatalog: readonly ComicIssue[] = [
  {
    id: "orbit-city-1",
    series: "Orbit City",
    number: "1",
    title: "A City in Orbit",
    synopsis:
      "Pilot Mira Vale and the Relay Crew answer a distress call from below the city.",
  },
  {
    id: "orbit-city-2",
    series: "Orbit City",
    number: "2",
    title: "The Long Descent",
    synopsis:
      "Mira returns to a darkened station to deal with the fallout from Signal Lost.",
  },
  {
    id: "night-shift-1",
    series: "Night Shift",
    number: "1",
    title: "Below the Grid",
    synopsis:
      "Engineers Oren Flint and Ren Iko find a second signal beneath the city’s power grid.",
  },
  {
    id: "night-shift-2",
    series: "Night Shift",
    number: "2",
    title: "Switchback",
    synopsis:
      "Ren traces the signal to an abandoned tower before the Night Shift loses contact.",
  },
  {
    id: "signal-lost-1",
    series: "Signal Lost",
    number: "1",
    title: "Dead Air",
    synopsis:
      "A citywide blackout forces the Relay Crew and Night Shift to pool their equipment.",
  },
  {
    id: "signal-lost-2",
    series: "Signal Lost",
    number: "2",
    title: "The Last Relay",
    synopsis:
      "Oren and Mira combine their findings to pinpoint the source of the distress call.",
  },
  {
    id: "signal-lost-3",
    series: "Signal Lost",
    number: "3",
    title: "Someone Is Listening",
    synopsis:
      "The two crews reach the transmitter and learn who has been calling for help.",
  },
];
