'use client';

import { useEffect, useState } from 'react';
import type { WeeklySlot } from '@/data/rooms';

// Wall-clock offset of `timeZone` at `instant`, in milliseconds (local minus UTC).
function zoneOffset(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23',
    year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(instant);
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return Date.UTC(n('year'), n('month') - 1, n('day'), n('hour'), n('minute'), n('second')) - Math.floor(instant.getTime() / 1000) * 1000;
}

// The next time the weekly slot starts (or the current one, for an hour after it starts).
export function nextOccurrence(slot: WeeklySlot, now = new Date()): Date | null {
  for (let i = 0; i < 9; i++) {
    const probe = new Date(now.getTime() + i * 86_400_000);
    const local = new Date(probe.getTime() + zoneOffset(probe, slot.timeZone));
    const guess = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), slot.hour, slot.minute);
    const start = new Date(guess - zoneOffset(new Date(guess), slot.timeZone));
    const startLocal = new Date(start.getTime() + zoneOffset(start, slot.timeZone));
    if (startLocal.getUTCDay() === slot.weekday && start.getTime() > now.getTime() - 3_600_000) return start;
  }
  return null;
}

// Shows a weekly meeting time in the visitor's own time zone. The server renders `fallback`
// (the time in the meeting's home zone); the browser then adds the local time.
export default function RoomSchedule({ slot, lang, fallback, localLabel }: {
  slot: WeeklySlot;
  lang: 'fr' | 'en';
  fallback: string;
  localLabel: string;
}) {
  const [local, setLocal] = useState<string | null>(null);

  useEffect(() => {
    const next = nextOccurrence(slot);
    if (!next) return;
    setLocal(new Intl.DateTimeFormat(lang === 'fr' ? 'fr-CA' : 'en-US', {
      weekday: 'long', hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
    }).format(next));
  }, [slot, lang]);

  return (
    <p className="text-sm">
      <span className="font-semibold">{fallback}</span>
      {local && <span className="block text-muted-foreground">{localLabel} {local}</span>}
    </p>
  );
}
