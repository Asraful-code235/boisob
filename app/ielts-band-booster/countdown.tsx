"use client";

import { useEffect, useState } from "react";
import { offerDeadline } from "./offer";

const number = new Intl.NumberFormat("bn-BD", { minimumIntegerDigits: 2 });
const units = [
  { label: "দিন", seconds: 86_400, range: Infinity },
  { label: "ঘণ্টা", seconds: 3_600, range: 24 },
  { label: "মিনিট", seconds: 60, range: 60 },
  { label: "সেকেন্ড", seconds: 1, range: 60 },
];

export function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const deadline = Date.parse(offerDeadline);
    const remaining = () => Math.max(0, Math.ceil((deadline - Date.now()) / 1_000));
    const initial = remaining();
    setSeconds(initial);
    if (initial === 0) return;

    const timer = window.setInterval(() => {
      const next = remaining();
      setSeconds(next);
      if (next === 0) window.clearInterval(timer);
    }, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="offer-countdown">
      <p>প্রকাশিত অফারের শেষ সময় <time dateTime={offerDeadline}>২ জানুয়ারি ২০২৭, দুপুর ২:২৬ (বাংলাদেশ সময়)</time></p>
      {seconds === 0 && <p>প্রকাশিত অফারের সময় শেষ হয়েছে। বর্তমান মূল্য Boisob-এর সঙ্গে নিশ্চিত করুন।</p>}
      {seconds !== null && seconds > 0 && (
        <dl className="offer-clock" aria-label="অফার শেষ হতে বাকি">
          {units.map((unit) => (
            <div key={unit.label}>
              <dt>{unit.label}</dt>
              <dd>{number.format(Math.floor(seconds / unit.seconds) % unit.range)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
