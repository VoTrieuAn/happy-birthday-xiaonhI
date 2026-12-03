import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Sparkles, User } from 'lucide-react';
import { useState } from 'react';
import { GATE_MESSAGES, RECIPIENT } from '../data/birthdayData';

export default function BirthdayGate({ onUnlock }) {
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedName = fullName.trim().replace(/\s+/g, ' ').toLowerCase();
    const isCorrectName = normalizedName === RECIPIENT.fullName.toLowerCase();
    const isCorrectDate = birthDate === RECIPIENT.birthDate;

    if (isCorrectName && isCorrectDate) {
      setErrorMsg('');
      onUnlock(RECIPIENT.fullName);
      return;
    }

    if (isCorrectName && !isCorrectDate) {
      setErrorMsg(GATE_MESSAGES.wrongDate);
    } else if (!isCorrectName && isCorrectDate) {
      setErrorMsg(GATE_MESSAGES.wrongName);
    } else {
      setErrorMsg(GATE_MESSAGES.stranger);
    }
    setShakeKey((prev) => prev + 1);
  };

  return (
    <section className="relative z-10 flex min-h-dvh items-center justify-center px-4 py-10 sm:px-6">
      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 18 }}
        animate={
          shakeKey > 0
            ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: shakeKey > 0 ? 0.42 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-3xl border border-white/12 bg-[#16193B]/85 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-8"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FBBF24]/30 bg-[#FBBF24]/10 text-[#FBBF24]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#FEFCE8] sm:text-5xl">
            Chào bạn nhỏ
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#E2D9F3] sm:text-base">
            Xác nhận một chút thông tin trước khi mở món quà bí mật nhé.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="gate-fullname"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-[#FEFCE8]"
            >
              <User className="h-4 w-4 text-[#FBBF24]" />
              <span>Họ và tên của bạn</span>
            </label>
            <input
              id="gate-fullname"
              type="text"
              autoComplete="name"
              placeholder="Ví dụ: Nguyễn Yến Nhi"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0B0D21]/80 px-4 py-3 text-base text-[#FEFCE8] placeholder:text-[#A5B4FC]/60 transition-colors focus:border-[#FBBF24] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="gate-birthdate"
              className="mb-2 flex items-center gap-2 text-sm font-medium text-[#FEFCE8]"
            >
              <Calendar className="h-4 w-4 text-[#FBBF24]" />
              <span>Ngày tháng năm sinh của bạn</span>
            </label>
            <input
              id="gate-birthdate"
              type="date"
              value={birthDate}
              onChange={(e) => {
                setBirthDate(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0B0D21]/80 px-4 py-3 text-base text-[#FEFCE8] transition-colors focus:border-[#FBBF24] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-[#FB7185]/40 bg-[#FB7185]/15 px-4 py-3 text-sm leading-relaxed text-[#FFE4E6]"
            >
              {errorMsg}
            </motion.div>
          )}

          <button
            type="submit"
            className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-6 py-3.5 text-base font-semibold text-[#0B0D21] shadow-[0_12px_28px_rgba(251,191,36,0.28)] transition-all duration-200 hover:bg-[#FCD34D] active:scale-[0.98]"
          >
            <span>Đi tới</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
