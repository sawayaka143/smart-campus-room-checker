import { FormEvent, useState } from "react";
import { CalendarCheck, GraduationCap, Lock, Unlock } from "lucide-react";
import { AvailabilityResult, BOOKINGS, MAX_DURATION_MINUTES, ROOM } from "@/lib/contract";
import { checkAvailability } from "@/lib/availability";
import ResultBanner from "@/components/ResultBanner";

export default function App() {
  const [startRaw, setStartRaw] = useState("");
  const [durationRaw, setDurationRaw] = useState("60");
  const [blocked, setBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResult(checkAvailability({ startRaw, durationRaw, blocked, bookings: BOOKINGS, now: new Date() }));
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-slate-900">Smart Campus</h1>
            <p className="text-xs text-slate-500">Room Availability Checker (code-based)</p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-4xl gap-4 px-4 py-6 md:grid-cols-[1fr_minmax(0,18rem)]">
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-sky-600" />
            <h2 className="font-semibold text-slate-900">
              {ROOM.name} <span className="font-normal text-slate-500">· {ROOM.building} · {ROOM.capacity} seats</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Start
              <input
                type="datetime-local"
                value={startRaw}
                onChange={(e) => setStartRaw(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-sky-500 focus:outline-none"
                data-testid="start"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Duration (minutes, 1 to {MAX_DURATION_MINUTES})
              <input
                type="text"
                inputMode="numeric"
                value={durationRaw}
                onChange={(e) => setDurationRaw(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-sky-500 focus:outline-none"
                data-testid="duration"
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={blocked}
              onChange={(e) => setBlocked(e.target.checked)}
              className="h-4 w-4 accent-red-600"
              data-testid="blocked"
            />
            {blocked ? <Lock className="h-4 w-4 text-red-600" /> : <Unlock className="h-4 w-4 text-emerald-600" />}
            Room status: <strong>{blocked ? "Blocked" : "Open"}</strong>
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-sky-600 px-4 py-2.5 font-semibold text-white hover:bg-sky-700 sm:w-auto"
            data-testid="check"
          >
            Check availability
          </button>

          <ResultBanner result={result} />
        </form>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 font-semibold text-slate-900">Existing bookings (read only)</h2>
          <ul className="space-y-2 text-sm" data-testid="bookings">
            {BOOKINGS.map((b) => (
              <li key={b.id} className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="font-medium text-slate-800">{b.title}</p>
                <p className="text-slate-500">
                  {b.start.replace("T", " ")} to {b.end.slice(11)}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </main>
      <p className="pb-6 text-center text-xs text-slate-400">Fictional sample data for demonstration purposes.</p>
    </div>
  );
}
