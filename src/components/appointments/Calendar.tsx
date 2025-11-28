'use client';
import { useMemo, useState } from 'react';
import AppointmentFormModal from './AppointmentFormModal';

type Event = { id: string; title: string; time?: string };
type EventsByDay = Record<string, Event[]>;

function formatYMD(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function monthName(date: Date) {
  return date.toLocaleString(undefined, { month: 'long', year: 'numeric' });
}

function addMonths(date: Date, n: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + n);
  return d;
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function getMonthGrid(date: Date) {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  const startWeekday = start.getDay();
  const totalDays = end.getDate();
  const cells: { date: Date; inMonth: boolean }[] = [];
  for (let i = 0; i < startWeekday; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() - (startWeekday - i));
    cells.push({ date: d, inMonth: false });
  }
  for (let i = 1; i <= totalDays; i++) {
    const d = new Date(date.getFullYear(), date.getMonth(), i);
    cells.push({ date: d, inMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1].date;
    const d = new Date(last);
    d.setDate(last.getDate() + 1);
    cells.push({ date: d, inMonth: false });
  }
  return cells;
}

export default function Calendar({ events = {} }: { events?: EventsByDay }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState<Date>(startOfMonth(today));
  const [selected, setSelected] = useState<string>(formatYMD(today));
  const [open, setOpen] = useState(false);
  const [dyn, setDyn] = useState<EventsByDay>({});
  const grid = useMemo(() => getMonthGrid(viewDate), [viewDate]);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const allEvents: EventsByDay = useMemo(() => {
    const merged: EventsByDay = { ...events };
    Object.keys(dyn).forEach((k) => {
      merged[k] = [...(merged[k] || []), ...dyn[k]];
    });
    return merged;
  }, [events, dyn]);
  const selectedEvents = allEvents[selected] || [];

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="xl:col-span-2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#80CFEB] via-[#40B8E1] to-[#02A1D7] px-4 py-4 text-white">
          <div className="text-lg font-semibold">{monthName(viewDate)}</div>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewDate(addMonths(viewDate, -1))} className="h-9 rounded-md border border-white/50 bg-white/90 px-3 text-sm text-[#00A0D7] shadow-sm hover:bg-white">
              Prev
            </button>
            <button onClick={() => setViewDate(startOfMonth(today))} className="h-9 rounded-md border border-white/50 bg-white/90 px-3 text-sm text-[#00A0D7] shadow-sm hover:bg-white">
              Today
            </button>
            <button onClick={() => setViewDate(addMonths(viewDate, 1))} className="h-9 rounded-md border border-white/50 bg-white/90 px-3 text-sm text-[#00A0D7] shadow-sm hover:bg-white">
              Next
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-px bg-zinc-200">
          {weekdays.map((w) => (
            <div key={w} className="bg-[#F7FAFC] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
              {w}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 p-2">
          {grid.map(({ date, inMonth }) => {
            const ymd = formatYMD(date);
            const isToday = formatYMD(today) === ymd;
            const isSelected = selected === ymd;
            const hasEvents = (events[ymd]?.length || 0) > 0;
            return (
              <button
                key={ymd}
                onClick={() => { setSelected(ymd); setOpen(true); }}
                className={`${
                  isSelected
                    ? 'bg-[#00A0D7] text-white'
                    : inMonth
                    ? 'bg-white text-[#2D3748]'
                    : 'bg-zinc-50 text-zinc-400'
                } group flex h-20 w-full flex-col justify-between rounded-lg border border-zinc-200 px-3 py-2 transition hover:border-[#00A0D7] hover:bg-[#00A0D7]/5`}
              >
                <div className="flex items-center justify-between">
                  <span className={`${isToday && !isSelected ? 'rounded bg-[#00A0D7]/10 px-1 text-[#00A0D7]' : ''}`}>{date.getDate()}</span>
                  {hasEvents && <span className={`h-2 w-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#00A0D7]'}`} />}
                </div>
                {hasEvents && <div className={`h-1.5 w-full rounded ${isSelected ? 'bg-white/70' : 'bg-[#00A0D7]/70'}`} />}
              </button>
            );
          })}
        </div>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-medium text-[#4A5568]">Appointments</div>
        <div className="mt-3 space-y-2">
          {selectedEvents.length === 0 && (
            <div className="rounded-md border border-dashed border-[#E8E8E8] bg-zinc-50 px-3 py-2 text-sm text-zinc-500">No appointments</div>
          )}
          {selectedEvents.map((ev) => (
            <div key={ev.id} className="flex items-center justify-between rounded-md border border-[#E8E8E8] bg-white px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-[#00A0D7]" />
                <div className="text-sm text-[#2D3748]">{ev.title}</div>
              </div>
              {ev.time && <div className="text-xs font-medium text-[#4A5568]">{ev.time}</div>}
            </div>
          ))}
        </div>
      </div>
      <AppointmentFormModal
        open={open}
        date={selected}
        onClose={() => setOpen(false)}
        onCreated={(e: { id: string; patientName: string; doctorName: string; startTime: string; endTime: string }) => {
          setDyn((prev) => ({
            ...prev,
            [selected]: [...(prev[selected] || []), { id: e.id, title: `${e.patientName} • ${e.doctorName}`, time: `${e.startTime} - ${e.endTime}` }],
          }));
        }}
      />
    </div>
  );
}