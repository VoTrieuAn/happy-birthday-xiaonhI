import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const MONTHS = Array.from({ length: 12 }, (_, i) => `Tháng ${i + 1}`);
const YEARS = Array.from({ length: 40 }, (_, i) => 2026 - i);

function formatDisplay(value) {
  if (!value) return '';
  const [y, m, d] = value.split('-');
  return `${d} / ${m} / ${y}`;
}

function getDaysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function getFirstWeekdayOffset(year, monthIndex) {
  const day = new Date(year, monthIndex, 1).getDay();
  return (day + 6) % 7;
}

export default function CrystalDatePicker({ id, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [openUpward, setOpenUpward] = useState(false);
  const containerRef = useRef(null);
  const popoverRef = useRef(null);

  const initialYear = value ? Number(value.split('-')[0]) : 2005;
  const initialMonth = value ? Number(value.split('-')[1]) - 1 : 0;

  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!open) return;

    if (!isMobile && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setOpenUpward(rect.bottom + 340 > window.innerHeight && rect.top > 340);
    }

    const handleOutside = (e) => {
      const insideTrigger = containerRef.current?.contains(e.target);
      const insidePopover = popoverRef.current?.contains(e.target);
      if (!insideTrigger && !insidePopover) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open, isMobile]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => Math.max(1987, y - 1));
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => Math.min(2026, y + 1));
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDay = (day) => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    onChange(`${viewYear}-${mm}-${dd}`);
    setOpen(false);
  };

  const totalDays = getDaysInMonth(viewYear, viewMonth);
  const offset = getFirstWeekdayOffset(viewYear, viewMonth);
  const blanks = Array.from({ length: offset });
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const calendarContent = (
    <>
      {isMobile && (
        <div className="mb-3 flex items-center justify-between border-b border-[#BAE6FD] pb-2.5">
          <span className="text-sm font-semibold text-[#0C2D48]">Chọn ngày sinh</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Đóng lịch"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F0F9FF] text-[#0C2D48] hover:bg-[#E0F2FE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Header: Prev / Month & Year Selects / Next */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label="Tháng trước"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#BAE6FD] text-[#0C2D48] transition-colors hover:bg-[#E0F2FE]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5">
          <select
            aria-label="Chọn tháng"
            value={viewMonth}
            onChange={(e) => setViewMonth(Number(e.target.value))}
            className="cursor-pointer rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1.5 text-sm font-semibold text-[#0C2D48] focus:border-[#0284C7] focus:outline-none"
          >
            {MONTHS.map((label, idx) => (
              <option key={label} value={idx}>
                {label}
              </option>
            ))}
          </select>

          <select
            aria-label="Chọn năm"
            value={viewYear}
            onChange={(e) => setViewYear(Number(e.target.value))}
            className="cursor-pointer rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1.5 text-sm font-semibold text-[#0C2D48] focus:border-[#0284C7] focus:outline-none"
          >
            {YEARS.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Tháng sau"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#BAE6FD] text-[#0C2D48] transition-colors hover:bg-[#E0F2FE]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="mb-1.5 grid grid-cols-7 text-center text-xs font-semibold text-[#0369A1]">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {blanks.map((_, idx) => (
          <div key={`blank-${idx}`} />
        ))}
        {days.map((day) => {
          const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isSelected = value === iso;
          return (
            <button
              key={day}
              type="button"
              onClick={() => selectDay(day)}
              className={`flex h-9 w-full cursor-pointer items-center justify-center rounded-lg font-medium transition-colors ${
                isSelected
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'text-[#0C2D48] hover:bg-[#E0F2FE] hover:text-[#0284C7]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border bg-white/90 px-4 py-3 text-left text-base transition-colors focus:outline-none ${
          open ? 'border-[#0284C7] ring-2 ring-[#0284C7]/20' : 'border-[#7DD3FC] hover:border-[#0284C7]'
        }`}
      >
        <span className={value ? 'font-medium text-[#0C2D48]' : 'text-[#64748B]'}>
          {value ? formatDisplay(value) : 'Chọn ngày / tháng / năm'}
        </span>
        <Calendar className="h-4 w-4 shrink-0 text-[#0284C7]" />
      </button>

      {/* Desktop / Tablet Popover */}
      {!isMobile && (
        <AnimatePresence>
          {open && (
            <motion.div
              ref={popoverRef}
              role="dialog"
              aria-label="Chọn ngày sinh"
              initial={{ opacity: 0, y: openUpward ? -6 : 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: openUpward ? -6 : 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute right-0 left-0 z-50 rounded-2xl border border-white/90 bg-white/95 p-4 shadow-[0_20px_50px_rgba(14,116,144,0.24)] backdrop-blur-md ${
                openUpward ? 'bottom-full mb-2' : 'top-full mt-2'
              }`}
            >
              {calendarContent}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Mobile Centered Modal (via Portal so it never clips or requires scrolling) */}
      {isMobile &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2D48]/50 p-4 backdrop-blur-sm"
              >
                <motion.div
                  ref={popoverRef}
                  role="dialog"
                  aria-label="Chọn ngày sinh"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-sm rounded-3xl border border-white/90 bg-white/98 p-4 shadow-[0_24px_60px_rgba(12,45,72,0.3)]"
                >
                  {calendarContent}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
