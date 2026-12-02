import { hostedCheckoutOrigin } from "../site";

export const checkoutUrl = `${hostedCheckoutOrigin}/#1231`;
export const offerDeadline = "2027-01-02T14:26:00+06:00";
export const price = 1199;
export const advertisedRegularPrice = 10000;

const bengaliNumber = new Intl.NumberFormat("bn-BD");

export function taka(amount: number) {
  return `৳${bengaliNumber.format(amount)}`;
}

export const books = [
  "Cambridge IELTS Academic 11–20",
  "The Official Cambridge Guide to IELTS",
  "Common Mistakes at IELTS Intermediate + Advanced",
  "Makkar IELTS Academic Essays From The Past Exams",
  "Makkar IELTS Graphs From The Past Exams",
  "Makkar IELTS Speaking Guesswork From The Past Exams",
  "IELTS Simon Master IELTS Speaking — Md. Ashiqur Rahman",
  "Simon IELTS Writing Task 1 and 2",
  "Rachel Mitchell Writing Task 1 & 2",
];
