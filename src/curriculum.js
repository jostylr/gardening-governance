import systems from "./curriculum-a.js";
import coordination from "./curriculum-b.js";
import liberty from "./curriculum-c.js";
import histories from "./curriculum-histories.js";
import democracy from "./democracy.js";
import seminar from "./reading-seminar.js";
import money from "./curriculum-money.js";
import development from "./curriculum-development.js";

import austrian from "./curriculum-austrian.js";
import { comparisonsUnit, historicalUnit } from "./austrian-comparisons.js";
import socialist from "./curriculum-socialist.js";
import communes from "./curriculum-communes.js";
import party from "./curriculum-party.js";
import { voicesUnit } from "./libertarian-voices.js";
import monetaryHistory from "./curriculum-money-origins.js";

// Sequence is editorial. Every course and card keeps its ID when reordered.
export const foundationCourses = [
  systems[0], systems[1], coordination[0], coordination[1], liberty[0],
  democracy, money, development, liberty[1], histories, seminar
];

export const specialistCourses = [
  {
    ...austrian,
    summary:"Read the Austrian economists through their own works and exchanges, from Menger to the Mises Institute. Compare their accounts of prices, money, and government with Chicago economists, contemporary empirical research, Thomas Sowell, and Glenn Loury. Then test claims of influence in Britain, the United States, and Chile.",
    lessons:[...austrian.lessons, ...comparisonsUnit, ...historicalUnit]
  },
  socialist,
  communes
];

export const inquiryCourses = [
  {...party, lessons:[...voicesUnit,...party.lessons]},
  monetaryHistory
];

export const courses = [...foundationCourses, ...specialistCourses, ...inquiryCourses];
