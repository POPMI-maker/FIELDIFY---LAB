import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Filter,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import FieldCard from '../components/fields/FieldCard';
import SelectDropdown from '../components/forms/SelectDropdown';
import { fetchAllFields } from '../services/fieldService';
import { formatSportName } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { currentUser } = useAuth();
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');

  const loadFields = async (forceRefresh = false) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllFields({ forceRefresh });
      setFields(data);
    } catch (err) {
      setError(err.message || 'Failed to retrieve sports fields. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFields(false);
  }, []);

  const sportDropdownOptions = useMemo(() => {
    const uniqueSports = Array.from(new Set(fields.map((item) => item.sportType))).sort();
    return [
      { value: 'all', label: 'All Sport Types' },
      ...uniqueSports.map((sport) => ({
        value: sport,
        label: formatSportName(sport),
      })),
    ];
  }, [fields]);

  // Array Manipulation: Filter by field name (search bar) & sport type (dropdown)
  const filteredFields = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return fields.filter((field) => {
      const matchesName =
        normalizedSearch.length === 0 ||
        field.name.toLowerCase().includes(normalizedSearch);

      const matchesSport =
        selectedSport === 'all' || field.sportType === selectedSport;

      return matchesName && matchesSport;
    });
  }, [fields, searchQuery, selectedSport]);

  const stats = useMemo(() => {
    if (fields.length === 0) {
      return { totalCourts: 0, sportCategories: 0, avgRating: '0.0' };
    }
    const sportSet = new Set(fields.map((f) => f.sportType));
    const sumRating = fields.reduce((acc, item) => acc + Number(item.rating || 0), 0);
    return {
      totalCourts: fields.length,
      sportCategories: sportSet.size,
      avgRating: (sumRating / fields.length).toFixed(1),
    };
  }, [fields]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSport('all');
  };

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedSport !== 'all';

  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Hero Section Inspired by Reference Lime Card */}
        <section className="bg-lime-hero-dark relative overflow-hidden rounded-3xl border border-[#1C2A06]/25 px-6 py-10 text-[#F6FFD9] shadow-xl sm:px-10 sm:py-12 dark:border-[#C9F31D]/25">
          <div className="bg-dither-grid pointer-events-none absolute inset-0 opacity-35" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#C9F31D]/40 bg-[#1C2A06]/85 px-3 py-1 text-xs font-semibold text-[#C9F31D]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  SEAMLESS BOOKING EXPERIENCE
                </span>
                {currentUser && (
                  <span className="font-mono-tech rounded-full bg-[#C9F31D] px-3 py-1 text-xs font-bold text-[#0B0B0B]">
                    WELCOME, {currentUser.username.toUpperCase()}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Find & Reserve Premier{' '}
                <span className="text-[#C9F31D]">Sports Courts</span> in Seconds.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#F6FFD9]/80 sm:text-base">
                Explore verified futsal pitches, badminton halls, basketball arenas, tennis courts,
                and Olympic pools with transparent hourly rates and instant slot scheduling.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/booking"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#C9F31D] px-5 py-3 text-sm font-extrabold text-[#0B0B0B] shadow-md transition hover:bg-[#d8fa4b]"
                >
                  <span>Reserve a Court Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/history"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#F6FFD9]/25 bg-[#0B0B0B]/50 px-5 py-3 text-sm font-semibold text-[#F6FFD9] backdrop-blur-xs transition hover:border-[#C9F31D]/60 hover:text-[#C9F31D]"
                >
                  <span>My Reservations</span>
                </Link>
              </div>
            </div>

            {/* Live Catalog Telemetry Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#C9F31D]/25 bg-[#0B0B0B]/75 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-[#F6FFD9]/10 pb-3">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#C9F31D]">
                    LIVE VENUE CATALOG
                  </span>
                  <Trophy className="h-4 w-4 text-[#C9F31D]" aria-hidden="true" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-[#1C2A06]/65 p-3">
                    <span className="block text-2xl font-extrabold text-[#F6FFD9]">
                      {loading ? '—' : stats.totalCourts}
                    </span>
                    <span className="font-mono-tech mt-0.5 block text-[10px] uppercase tracking-wider text-[#C9F31D]">
                      COURTS
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#1C2A06]/65 p-3">
                    <span className="block text-2xl font-extrabold text-[#F6FFD9]">
                      {loading ? '—' : stats.sportCategories}
                    </span>
                    <span className="font-mono-tech mt-0.5 block text-[10px] uppercase tracking-wider text-[#C9F31D]">
                      SPORTS
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#1C2A06]/65 p-3">
                    <span className="block text-2xl font-extrabold text-[#F6FFD9]">
                      {loading ? '—' : stats.avgRating}
                    </span>
                    <span className="font-mono-tech mt-0.5 block text-[10px] uppercase tracking-wider text-[#C9F31D]">
                      AVG RATING
                    </span>
                  </div>
                </div>

                {/* Reference 4-Stop Lime Swatch Bar */}
                <div className="mt-4 grid grid-cols-4 gap-2 pt-1" aria-hidden="true">
                  <div className="h-2.5 rounded-full bg-[#0B0B0B] ring-1 ring-white/20" />
                  <div className="h-2.5 rounded-full bg-[#1C2A06]" />
                  <div className="h-2.5 rounded-full bg-[#C9F31D]" />
                  <div className="h-2.5 rounded-full bg-[#F6FFD9]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Sport Dropdown Filter Bar */}
        <search
          aria-label="Search and filter sports fields"
          className="rounded-2xl border border-[#1C2A06]/18 bg-white p-4 shadow-sm sm:p-5 dark:border-[#C9F31D]/20 dark:bg-[#13190C]"
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 items-end gap-4 md:grid-cols-12"
          >
            {/* Search Field by Name */}
            <div className="md:col-span-7">
              <label
                htmlFor="field-search-input"
                className="mb-1.5 block text-sm font-semibold text-[#0B0B0B] dark:text-[#F6FFD9]"
              >
                Search Court by Name
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526633] dark:text-[#93A870]"
                />
                <input
                  id="field-search-input"
                  name="search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type a court name (e.g., Lapangan GN, FO Field, ViDidy)..."
                  spellCheck={false}
                  autoComplete="off"
                  className="min-h-12 w-full rounded-xl border border-[#1C2A06]/25 bg-[#F6FFD9]/35 py-2.5 pl-10 pr-10 text-base text-[#0B0B0B] placeholder-[#526633]/65 transition hover:border-[#1C2A06]/50 dark:border-[#C9F31D]/20 dark:bg-[#0B0B0B]/60 dark:text-[#F6FFD9] dark:placeholder-[#93A870]/65 dark:hover:border-[#C9F31D]/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#526633] hover:bg-[#1C2A06]/10 dark:text-[#93A870] dark:hover:bg-[#C9F31D]/15"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter by Sport Type Dropdown */}
            <div className="md:col-span-5">
              <SelectDropdown
                id="sport-type-filter"
                name="sportType"
                label="Filter by Sport Type"
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                options={sportDropdownOptions}
                includePlaceholder={false}
                icon={Filter}
              />
            </div>
          </form>

          {/* Filter Results Status Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C2A06]/10 pt-3 text-xs dark:border-[#C9F31D]/12">
            <div className="flex items-center gap-2 text-[#526633] dark:text-[#93A870]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#1C2A06] dark:text-[#C9F31D]" aria-hidden="true" />
              <span>
                Showing{' '}
                <strong className="font-bold text-[#0B0B0B] dark:text-[#F6FFD9]">
                  {filteredFields.length}
                </strong>{' '}
                of {fields.length} available facilities
                {selectedSport !== 'all' && ` in ${formatSportName(selectedSport)}`}
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-mono-tech inline-flex items-center gap-1 rounded-lg bg-[#1C2A06]/10 px-2.5 py-1 text-[11px] font-bold text-[#1C2A06] transition hover:bg-[#1C2A06] hover:text-[#C9F31D] dark:bg-[#C9F31D]/15 dark:text-[#C9F31D] dark:hover:bg-[#C9F31D] dark:hover:text-[#0B0B0B]"
              >
                <X className="h-3 w-3" />
                Reset Filters
              </button>
            )}
          </div>
        </search>

        {/* Catalog Grid Content */}
        {loading ? (
          <div
            aria-busy="true"
            aria-label="Loading available sports fields"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-2xl border border-[#1C2A06]/12 bg-white/70 p-4 dark:border-[#C9F31D]/15 dark:bg-[#13190C]"
              >
                <div className="h-48 w-full rounded-xl bg-[#1C2A06]/15 dark:bg-[#1C2A06]/60" />
                <div className="mt-5 h-5 w-2/3 rounded bg-[#1C2A06]/15 dark:bg-[#1C2A06]/60" />
                <div className="mt-3 h-4 w-1/2 rounded bg-[#1C2A06]/10 dark:bg-[#1C2A06]/40" />
                <div className="mt-8 h-10 w-full rounded-xl bg-[#1C2A06]/15 dark:bg-[#1C2A06]/60" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-500/30 bg-white p-8 text-center dark:bg-[#13190C]"
          >
            <h2 className="text-lg font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              Unable to Load Sports Catalog
            </h2>
            <p className="mt-1.5 text-sm text-[#526633] dark:text-[#93A870]">{error}</p>
            <button
              type="button"
              onClick={() => loadFields(true)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B0B0B] px-5 py-2.5 text-sm font-bold text-[#C9F31D] dark:bg-[#C9F31D] dark:text-[#0B0B0B]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : filteredFields.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#1C2A06]/25 bg-white/80 px-6 py-14 text-center dark:border-[#C9F31D]/25 dark:bg-[#13190C]">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#1C2A06] dark:text-[#C9F31D]">
              NO MATCHING COURTS FOUND
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-[#0B0B0B] dark:text-[#F6FFD9]">
              No facilities match your current search criteria
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#526633] dark:text-[#93A870]">
              Try adjusting your search keywords or selecting &ldquo;All Sport Types&rdquo; from
              the sport filter dropdown.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0B0B0B] px-5 py-2.5 text-sm font-bold text-[#C9F31D] transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B]"
            >
              <span>Show All Available Courts</span>
            </button>
          </div>
        ) : (
          <section aria-label="Available sports fields">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFields.map((field) => (
                <FieldCard key={field.id} field={field} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageLayout>
  );
}
