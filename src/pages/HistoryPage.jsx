import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarRange,
  CheckCircle2,
  Compass,
  Database,
  Layers,
  Radio,
  Trash2,
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import BookingHistoryCard from '../components/booking/BookingHistoryCard';
import { useBookings } from '../context/BookingContext';

const FILTER_TABS = [
  { id: 'all', label: 'All Reservations' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

export default function HistoryPage() {
  const { bookings, summary, seedSampleBookings, clearBookings } = useBookings();
  const [activeTab, setActiveTab] = useState('all');

  const filteredBookings = useMemo(() => {
    if (activeTab === 'all') return bookings;
    return bookings.filter((item) => item.status === activeTab);
  }, [bookings, activeTab]);

  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1C2A06]/15 pb-6 sm:flex-row sm:items-end dark:border-[#C9F31D]/15">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1C2A06]/20 bg-[#C9F31D] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B0B0B]">
              <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
              RESERVATION LOG • 05/05
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B0B0B] dark:text-[#F6FFD9]">
              Booking History & Status
            </h1>
            <p className="mt-1 text-sm text-[#526633] dark:text-[#93A870]">
              Track your upcoming court sessions and completed matches. Reservations automatically
              transition to Completed once their scheduled time has passed.
            </p>
          </div>

          {bookings.length > 0 && (
            <div className="flex items-center gap-2">
              <Link
                to="/booking"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B0B0B] px-4 text-xs font-bold text-[#C9F31D] transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B]"
              >
                <span>New Booking</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={clearBookings}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#1C2A06]/20 bg-white px-3.5 text-xs font-semibold text-[#526633] transition hover:border-red-500/40 hover:text-red-600 dark:border-[#C9F31D]/20 dark:bg-[#13190C] dark:text-[#93A870] dark:hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear Log</span>
              </button>
            </div>
          )}
        </div>

        {/* Summary Cards: Total, Active, Completed */}
        <section
          aria-label="Booking summary statistics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-[#1C2A06]/18 bg-white p-5 shadow-xs dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
                Total Bookings
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B0B0B] text-[#C9F31D] dark:bg-[#1C2A06]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {summary.total}
            </p>
            <p className="mt-1 text-xs text-[#526633] dark:text-[#93A870]">
              All recorded court reservations
            </p>
          </div>

          <div className="rounded-2xl border border-[#1C2A06]/20 bg-white p-5 shadow-xs dark:border-[#C9F31D]/30 dark:bg-[#13190C]">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
                Active Reservations
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C9F31D] text-[#0B0B0B]">
                <Radio className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#1C2A06] dark:text-[#C9F31D]">
              {summary.active}
            </p>
            <p className="mt-1 text-xs text-[#526633] dark:text-[#93A870]">
              Upcoming scheduled sessions
            </p>
          </div>

          <div className="rounded-2xl border border-[#1C2A06]/18 bg-white p-5 shadow-xs dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#526633] dark:text-[#93A870]">
                Completed Sessions
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C2A06]/12 text-[#1C2A06] dark:bg-[#F6FFD9]/10 dark:text-[#F6FFD9]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              {summary.completed}
            </p>
            <p className="mt-1 text-xs text-[#526633] dark:text-[#93A870]">
              Past reservation time completed
            </p>
          </div>
        </section>

        {/* Filter Tabs: All, Active, Completed */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter reservations by status"
            className="inline-flex rounded-2xl border border-[#1C2A06]/18 bg-white p-1.5 dark:border-[#C9F31D]/20 dark:bg-[#13190C]"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              const tabCount =
                tab.id === 'all'
                  ? summary.total
                  : tab.id === 'active'
                    ? summary.active
                    : summary.completed;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm',
                    selected
                      ? 'bg-[#C9F31D] text-[#0B0B0B] shadow-xs'
                      : 'text-[#526633] hover:text-[#0B0B0B] dark:text-[#93A870] dark:hover:text-[#F6FFD9]',
                  ].join(' ')}
                >
                  <span>{tab.label}</span>
                  <span
                    className={[
                      'font-mono-tech rounded-full px-2 py-0.5 text-[11px]',
                      selected
                        ? 'bg-[#0B0B0B] text-[#C9F31D]'
                        : 'bg-[#1C2A06]/10 text-[#1C2A06] dark:bg-[#F6FFD9]/10 dark:text-[#F6FFD9]',
                    ].join(' ')}
                  >
                    {tabCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Booking Cards List or Friendly Empty Message */}
        {bookings.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-[#1C2A06]/25 bg-white/85 px-6 py-16 text-center shadow-xs dark:border-[#C9F31D]/25 dark:bg-[#13190C]">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9F31D]/35 text-[#1C2A06] dark:bg-[#1C2A06] dark:text-[#C9F31D]">
              <Compass className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B0B0B] sm:text-2xl dark:text-[#F6FFD9]">
              You Have No Court Reservations Yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#526633] dark:text-[#93A870]">
              Ready for your next game? Explore our verified futsal, basketball, badminton, and
              tennis facilities to schedule your first court session!
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0B0B0B] px-6 py-3 text-sm font-bold text-[#C9F31D] shadow-md transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Browse Available Fields</span>
              </Link>
              <button
                type="button"
                onClick={seedSampleBookings}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#1C2A06]/25 bg-[#F6FFD9]/70 px-5 py-3 text-xs font-bold text-[#1C2A06] transition hover:bg-[#C9F31D]/35 dark:border-[#C9F31D]/25 dark:bg-[#1C2A06]/50 dark:text-[#F6FFD9] dark:hover:bg-[#1C2A06]"
              >
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>Load Sample History (1 Active + 1 Completed)</span>
              </button>
            </div>
          </section>
        ) : filteredBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#1C2A06]/20 bg-white/70 p-10 text-center dark:border-[#C9F31D]/20 dark:bg-[#13190C]">
            <p className="text-base font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
              No {activeTab} reservations found.
            </p>
            <p className="mt-1 text-xs text-[#526633] dark:text-[#93A870]">
              Switch tabs above to inspect your other booking records.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredBookings.map((booking) => (
              <BookingHistoryCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
