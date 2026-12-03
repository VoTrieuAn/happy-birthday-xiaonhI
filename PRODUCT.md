# PRODUCT.md — Happy Birthday Nguyễn Yến Nhi (05/12/2005)

## Product Overview
A personal, responsive birthday celebration website built with React, Vite, and Tailwind CSS, designed for mobile, tablet, and desktop viewing and ready for Vercel/Netlify deployment.

## Audience & Recipient
- **Recipient:** Nguyễn Yến Nhi (born 05/12/2005 — Sagittarius ♐).
- **Personality & Tone:** Warm, optimistic, free-spirited, energetic, and heartfelt. The experience should feel personal, magical, and playful without being cluttered.
- **Mode:** `Experience` + `Persuade` (emotional storytelling & interactive celebration).

## Core User Flow
1. **BirthdayGate (`Bước 0`):** A welcoming form with two fields:
   - `Họ và tên của bạn` (text input)
   - `Ngày tháng năm sinh của bạn` (`<input type="date" />`)
   - Button: `Đi tới ->`
   - Exact validation messages:
     - Name == `"Nguyễn Yến Nhi"` & DOB == `"2005-12-05"` -> proceed to Gift Intro.
     - Name == `"Nguyễn Yến Nhi"` & DOB != `"2005-12-05"` -> `"Nhi nhập lại ngày tháng năm sinh nhé"`
     - Name != `"Nguyễn Yến Nhi"` & DOB == `"2005-12-05"` -> `"Nhi nhập họ tên đầy đủ nhé!!"`
     - Both wrong -> `"Trang này chỉ dành cho mình bạn không dành cho ai khác đâu nên là đừng cố thử nhé!"`
2. **GiftIntro (`Bước 1`):** Interactive birthday gift/envelope reveal with Sagittarius motif (`05.12`), triggering background birthday music (synthesized Web Audio / optional mp3) and confetti.
3. **HeroSection (`Bước 2`):** Personalized "Happy Birthday" banner with SVG Sagittarius constellation, floating balloons, and warm wishes.
4. **InteractiveCake (`Bước 3`):** Multi-tier SVG birthday cake with flickering candles; supports clicking **"Ước & Thổi nến"** and optional microphone blow detection, followed by smoke, confetti, and a birthday wish reveal.
5. **MemoryTimeline (`Bước 4`):** Responsive Polaroid/timeline gallery (1 col mobile, 2 col tablet, 3 col desktop) with Lightbox modal and easily editable `src/data/birthdayData.js`.
6. **WishCard (`Bước 5`):** Interactive flip/open birthday letter with heartfelt message.
7. **Shared Controls:** Persistent `MusicPlayer` toggle button (min 44x44px touch target) and performance-tuned `StarfieldBackground`.
