"use client";

import { Container } from "../layout/container";
import {
  addDays,
  addHours,
  addMinutes,
  addMonths,
  addSeconds,
  addYears,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInMonths,
  differenceInSeconds,
  differenceInYears,
} from "date-fns";
import { Highlighted } from "../ui/highlighted";
import { Card } from "../ui/card";
import { useEffect, useState } from "react";

const specialDate = new Date(2022, 11, 22, 18, 0, 0);

interface ElapsedBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const INITIAL_ELAPSED: ElapsedBreakdown = {
  years: 0,
  months: 0,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

function getElapsedBreakdown(from: Date, to: Date): ElapsedBreakdown {
  if (to <= from) {
    return INITIAL_ELAPSED;
  }

  let cursor = new Date(from);

  const years = differenceInYears(to, cursor);
  cursor = addYears(cursor, years);

  const months = differenceInMonths(to, cursor);
  cursor = addMonths(cursor, months);

  const days = differenceInDays(to, cursor);
  cursor = addDays(cursor, days);

  const hours = differenceInHours(to, cursor);
  cursor = addHours(cursor, hours);

  const minutes = differenceInMinutes(to, cursor);
  cursor = addMinutes(cursor, minutes);

  const seconds = Math.max(0, differenceInSeconds(to, cursor));
  cursor = addSeconds(cursor, seconds);

  return { years, months, days, hours, minutes, seconds };
}

export function Footer() {
  const [elapsed, setElapsed] = useState<ElapsedBreakdown>(INITIAL_ELAPSED);

  useEffect(() => {
    const syncElapsed = () => {
      setElapsed(getElapsedBreakdown(specialDate, new Date()));
    };

    syncElapsed();
    const interval = setInterval(syncElapsed, 1000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { key: "years", value: elapsed.years, label: `${elapsed.years} años` },
    { key: "months", value: elapsed.months, label: `${elapsed.months} meses` },
    { key: "days", value: elapsed.days, label: `${elapsed.days} días` },
    { key: "hours", value: elapsed.hours, label: `${elapsed.hours} horas` },
    {
      key: "minutes",
      value: elapsed.minutes,
      label: `${elapsed.minutes} minutos`,
    },
    {
      key: "seconds",
      value: elapsed.seconds,
      label: `${elapsed.seconds} segundos`,
    },
  ];

  return (
    <footer className="pb-12!">
      <Container>
        <h2 className="text-xl">
          Voy a repetir lo mismo del año pasado, pero no puedo evitarlo.
          <Highlighted>Cada segundo a tu lado es un regalo 𖹭</Highlighted>
        </h2>

        <div className="mt-4 flex flex-wrap gap-4">
          {stats
            .filter((stat) => stat.value > 0)
            .map((stat) => (
              <Card
                key={stat.key}
                className="flex flex-col gap-2 flex-1 min-w-36"
              >
                <h3>{stat.label}</h3>
              </Card>
            ))}
        </div>
      </Container>
    </footer>
  );
}
