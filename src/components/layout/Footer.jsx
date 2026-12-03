import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1C2A06]/15 bg-white/60 transition-colors dark:border-[#C9F31D]/15 dark:bg-[#0B0B0B]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B0B0B] font-mono-tech text-xs font-bold text-[#C9F31D] dark:border dark:border-[#C9F31D]/30">
                FL
              </span>
              <span className="text-base font-extrabold tracking-tight text-[#0B0B0B] dark:text-[#F6FFD9]">
                FIELDIFY
              </span>
              <span className="font-mono-tech rounded-md bg-[#C9F31D]/30 px-2 py-0.5 text-[11px] font-semibold text-[#1C2A06] dark:bg-[#1C2A06] dark:text-[#C9F31D]">
                SEAMLESS BOOKING
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#526633] dark:text-[#93A870]">
              Modern sports facility catalog and instant court reservation platform for futsal,
              basketball, badminton, tennis, volleyball, and swimming venues.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1C2A06] dark:text-[#D4E4B5]">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/booking" className="hover:underline">
              Book Court
            </Link>
            <Link to="/history" className="hover:underline">
              History
            </Link>
            <Link to="/login" className="hover:underline">
              Login
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </div>
        </div>

        {/* Lime Palette Signature Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#1C2A06]/10 pt-5 sm:flex-row sm:items-center dark:border-[#C9F31D]/10">
          <p className="font-mono-tech text-[11px] text-[#526633] dark:text-[#93A870]">
            © {new Date().getFullYear()} FIELDIFY SPORTS PLATFORM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3.5 w-7 rounded-sm border border-black/10 bg-[#0B0B0B]" />
            <span className="h-3.5 w-7 rounded-sm border border-black/10 bg-[#1C2A06]" />
            <span className="h-3.5 w-7 rounded-sm border border-black/10 bg-[#C9F31D]" />
            <span className="h-3.5 w-7 rounded-sm border border-black/20 bg-[#F6FFD9]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
