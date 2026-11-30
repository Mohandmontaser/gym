# CHANGELOG — IronLog PPL

## [1.5.1] - Removed Bottom Rest Timer on Set Checkmark & Contextual Back Navigation with Exact Exercise Scroll Restoration

### 1. Completely Removed Bottom Rest Timer Popup
* **No Popup on Set Checkmark**:
  - Removed `timer.startTimer(...)` from set completion in `ExerciseCardLoggerComponent`.
  - Checking a set now strictly marks the set as finished with green styling and updates progress percentage, with zero drawers, popups, or timer bars appearing from the bottom.
  - Removed `<app-rest-timer-bar />` from the root layout in `app.html` and `app.ts` to ensure no floating timer overlay can ever cover the screen or bottom tabs.

### 2. Contextual Back Navigation & Scroll Restoration to Exact Exercise
* **Smart Back Button in Exercise Details**:
  - Replaced hardcoded `routerLink="/exercises"` back button in `ExerciseDetailComponent` with an intelligent `goBack()` handler.
  - When opened from an active workout (e.g. from `/workout` with `dayId` and `week`), clicking the back button returns directly to the active workout screen rather than the general exercise library.
  - If opened from the general exercise library (`/exercises`), it returns to the library cleanly.
* **Exact Exercise Scroll & Expansion Restoration**:
  - The return route carries `scrollEx: exercise.id`.
  - `TodayComponent` automatically preserves and activates the exact week and training day the user was on.
  - `TodayComponent` smooth-scrolls directly to the specific exercise card, centers it in the viewport right below the sticky header, applies a subtle pulse outline highlight, and auto-expands the card ready for set logging.
  - Refactored day pill scrolling to operate on the horizontal container alone (`days-strip-container.scrollTo`), preventing horizontal pill centering from fighting against vertical page scrolling.

---

## [1.5.0] - Exercise Program Updates: Replaced Dips & Chest-Supported Row, Added Incline Barbell, Decline Cable, T-Bar Row & Kickbacks, Multi-Day History

### 1. Program Structure Changes
* **Day 2 (Pull 1)**:
  - Added **ترايسبس دمبل كيك باك (Dumbbell Triceps Kickback)**: 3 sets x 12–15 reps, rest 60–90 s. Positioned after Incline Dumbbell Curl and before forearm work. Total sets: 29.
* **Day 5 (Push 2)**:
  - Reordered and updated exercise sequence (total sets: 32):
    1. Overhead Press (barbell): 4 x 6–8, rest 150 s.
    2. **NEW: بنش علوي بالبار (Incline Barbell Bench Press)**: 3 x 8–10, rest 2 min (120 s).
    3. Flat Dumbbell Press: 3 x 8–12, rest 90 s.
    4. **REPLACES Dips: بنش سفلي بالكابل (Decline Cable Bench Press)**: 3 x 10–12, rest 90 s.
    5. Cable Lateral Raise: 4 x 15–20, rest 60 s.
    6. Low-to-High Cable Crossover: 3 x 12–15, rest 60 s.
    7. Skull Crushers: 3 x 8–12, rest 75 s.
    8. Rope Pushdown: 3 x 12–15, rest 60 s.
    9. Hanging Leg Raise: 3 x 10–15, rest 60 s.
    10. Ab Wheel Rollout: 3 x 8–12, rest 60 s.
* **Day 6 (Pull 2)**:
  - **REPLACES Chest-Supported Row: تي بار رو (T-Bar Row, plate-loaded)**: 4 x 8–10, rest 2 min (120 s).
  - Added **ترايسبس دمبل كيك باك (Dumbbell Triceps Kickback)**: 3 x 12–15, rest 75 s. Positioned after Preacher Curl and before forearm work. Total sets: 31.
* **Day 1 (Push 1)**:
  - Kept Incline Dumbbell Press unchanged.

---

### 2. Complete Purge of Removed Exercises
* Completely purged `dips` and `chest-supported-row` from the entire codebase:
  - Data files (`exercises.data.ts`, `program.data.ts`, `image-map.ts`).
  - Public assets: Deleted `public/images/exercises/dips/`, `public/images/exercises/chest-supported-row/`, and legacy `public/assets/exercises/dips.svg`.
  - Zero mentions of "dips", "متوازي", "machine chest press", "chest-supported", or "مسنود" across all source files, documentation, scripts, and tests.

---

### 3. Detailed Arabic Guides & Media Integration
* Added rich educational Arabic guides for all 4 exercises:
  - 5 sequential execution steps (`خطوات الأداء`).
  - 3 critical form cues (`نصائح وتكنيك`).
  - Common mistakes (`أخطاء شائعة`).
  - Viable alternatives (`بدائل`).
  - YouTube search fallback links (`searchQuery`).
* **Image Assets**:
  - Mapped to `free-exercise-db` entries:
    - `incline-barbell-press` -> `Barbell_Incline_Bench_Press_-_Medium_Grip`
    - `decline-cable-press` -> `Cable_Iron_Cross` (Standing High-to-Low Decline Cable Press / Crossover, with standing posture, pulleys set high, pressing downward to the lower chest)
    - `t-bar-row` -> `T-Bar_Row_with_Handle`
    - `db-triceps-kickback` -> `Tricep_Dumbbell_Kickback`
  - Downloaded `0.jpg` (start position) and `1.jpg` (peak contraction) for each exercise.
  - Aligned Arabic steps and form cues for `decline-cable-press` to the standing high-to-low execution matching both the updated photos and the instructional video.
  - Image verification script (`npm run check:images`) reports 110/110 images valid (0 missing, 0 fallbacks).

---

### 4. Multi-Day Progression Table in Exercise Detail View
* Supported exercises that appear on multiple days (such as `db-triceps-kickback` on Day 2 and Day 6):
  - When accessed from the active workout (`TodayComponent`), the route passes `?dayId=day-X`, showing the 4-week progression table for that specific day.
  - When accessed directly from the **Exercises Library** tab (`ExerciseLibraryComponent`), the component detects all days featuring the exercise via `programService.getDaysForExercise(id)` and renders a dedicated 4-week comparison table for each day, complete with badges (`اليوم الثاني: Pull 1` / `اليوم السادس: Pull 2`).

---

### 5. Verification & Testing
* **Automated Unit Tests**:
  - Expanded `src/app/services/program.service.spec.ts` to test Day 2, Day 5, and Day 6 exercise lists, set counts, multi-day kickback mapping, and verified absence of removed exercises.
  - 34/34 tests pass (`npm test -- --watch=false`).
* **Production Build**:
  - `npm run build` succeeds with 0 errors and 0 warnings.
* **Mobile Viewport Verification**:
  - Verified on 390x844 mobile viewport: Day 5 workout list, Day 6 workout list, all 4 exercise pages, and the dual 4-week progression tables for kickbacks.

---

## [1.4.0] - Updated Supplements List in Food Tab (Added Zinc, Multivitamins, B12; Removed Vitamin D & Magnesium)

### 1. Removed Obsolete Supplements
* **Removed Vitamin D (and Vitamin K / D3+K2) & Magnesium**:
  - Completely purged all mentions, IDs, and references from the codebase (`supplements.data.ts`, `SAMPLE_DAY_OF_EATING`, `Supplement` models, and templates).
  - Ensured absolute zero occurrences of "vitamin d", "فيتامين د", "vitamin k", "فيتامين ك", "magnesium", "مغنيسيوم", and "ماغنسيوم" across the entire codebase.
  - Removed generic disclaimer line from the supplements section.

### 2. Added Three Targeted Supplements
* **Added Zinc, Multivitamins, and Vitamin B12**:
  1. **زنك (Zinc)**: الجرعة: `15–30 مجم` | الميعاد: `مرة في اليوم مع وجبة (الأفضل العشا)`.
  2. **مالتي فيتامينز (Multivitamin)**: الجرعة: `حبة واحدة` | الميعاد: `مرة في اليوم مع الفطار`.
  3. **فيتامين B12 (Vitamin B12)**: الجرعة: `1000 مكجم` | الميعاد: `مرة في اليوم، الأفضل الصبح`.
* **Clean Card Presentation**:
  - Cards contain **only** the supplement name, dose (`الجرعة`), and the best time (`الميعاد`).
  - No warnings, no tips, no health advice, no "consult a doctor", no "get a blood test", and no disclaimer text on these cards.

### 3. Preserved Existing Core Supplements & Daily Checklist
* **Complete 8-Item Supplements List**:
  1. واي بروتين (Whey Protein)
  2. كرياتين مونوهيدرات (Creatine Monohydrate)
  3. أحماض أمينية أساسية (EAA)
  4. بري وورك أوت (طاقة وتركيز)
  5. زنك
  6. مالتي فيتامينز
  7. فيتامين B12
  8. أوميجا 3 زيت السمك (Omega-3)
* **Daily Check-Off Tracking**:
  - All 8 supplements include daily interactive check-off switches (`تم أخذها ✓` / `في الانتظار`) persisted in local storage.
  - Safe parsing of existing `localStorage` keys ignores legacy removed items without data loss for valid entries.

### 4. Verification & Testing
* **Unit Tests**:
  - Added test suite `src/app/data/supplements.data.spec.ts` testing the exact 8 supplements in order, absence of removed supplements, card contents, and safe legacy storage filtering.
  - 29/29 tests pass (`npm test -- --watch=false`).
* **Production Build**:
  - `npm run build` completed with 0 errors and 0 warnings.
* **Mobile Viewport Verification**:
  - Verified on mobile viewport 390x844 with clean checklist rendering and open cards.

---

## [1.3.0] - Athletic Week & Day Selectors Redesign, Flexible Early Finish & Non-Punitive Progress Tracking

### 1. Polished Week Selector (4 Cards in One Row)
* **Single-Row Equal Distribution**:
  - Replaced legacy week selector with 4 equal-width cards in a single row (`grid grid-cols-4 gap-2`) with zero horizontal scrolling.
  - Centered vertical stack: muted top line "الأسبوع", large bold ordinal line ("الأول" / "الثاني" / "الثالث" / "الرابع"), bold completion percentage, and a thin 4px progress bar pinned to the bottom.
  - Styled with 16px corner radius (`rounded-2xl`), 1px border (`border-[#E5E7EB]`), 12px padding, and minimum 84px height.
* **Responsive Visual States**:
  - **غير مبدوء (Not Started)**: White card (`bg-white`), muted gray progress bar (`bg-[#E5E7EB]`), `0%`.
  - **قيد التنفيذ (In Progress)**: White card (`bg-white`), bright orange progress bar (`bg-[#F26B1D]`), bold orange percentage.
  - **مكتمل (Finished)**: Solid athletic green background (`bg-[#16A34A]`), crisp white text (`text-white`), checkmark icon (`✓`), and the real overall week average percentage displayed.
  - **محدد (Selected)**: Crisp 2px dark outline (`ring-2 ring-[#111827] border-[#111827]`), visible on both unfinished and finished cards.

---

### 2. Athletic Day Selector Strip (7 Cards with Horizontal Snap Scroll)
* **Horizontally Scrollable 7-Day Strip**:
  - Horizontally scrollable container (`flex gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-none`) containing all 7 cards in strict order: Day 1 (Push 1), Day 2 (Pull 1), Day 3 (Legs 1), Day 4 (راحة), Day 5 (Push 2), Day 6 (Pull 2), Day 7 (Legs 2).
  - Smooth native scroll-into-view behavior (`scrollIntoView({ behavior: 'smooth', inline: 'center' })`) automatically centers the selected day on initial load and upon week switches.
  - Card dimensions ~84 x 112 px, 16px corner radius, centered vertical stack:
    - Small muted label: "اليوم"
    - Bold ordinal number: "الأول" through "السابع"
    - Small workout identifier: "Push 1", "Pull 1", "Legs 1", "راحة", "Push 2", "Pull 2", "Legs 2"
    - Bottom circular progress ring: 32x32 SVG ring with dynamic stroke-dashoffset displaying the completion percentage inside.
* **Day States & Day 4 Rest Day**:
  - **Not Started (0%)**: White card, light gray circular ring, "0%".
  - **In Progress (1-99%)**: White card, bright orange border (`border-[#F26B1D]`), orange progress ring with live percentage.
  - **Finished**: Solid green background (`bg-[#16A34A]`), white text, checkmark icon (`✓`), and the real achieved volume percentage (e.g. `92%` or `100%`).
  - **يوم راحة (Day 4 Rest Day)**: Soft gray background (`bg-[#F3F4F6]`), Lucide bed icon (`راحة`), no percentage ring.
  - **Selected**: 2px dark outline (`ring-2 ring-[#111827]`) with an active indicator dot.
* **One-Line Selected Day Summary**:
  - Below the selector strip, a dedicated progress bar with a clean summary line: `اليوم الأول: Push 1 - 70%` and a live progress indicator.

---

### 3. Flexible Early Finish & Non-Punitive Progress Tracking
* **Overrode Strict 100% Day Completion Rule**:
  - The "خلّصت التمرين" button is **actively enabled as soon as >= 1 set is checked** (`totalCountedSets > 0`).
  - Users can finish their workout early (e.g. at 90% or 92%) whenever time or fatigue requires, with zero guilt dialogs, warnings, or friction.
  - Tapping records the completion immediately, displaying a friendly toast: `"تم حفظ التمرين - 90%"`.
  - The finished day turns solid green (`#16A34A`) and proudly displays its true percentage (e.g. `90%`).
  - Auto-finish continues to trigger seamlessly if 100% of sets are checked.
* **"تراجع ↺" (Undo) Action**:
  - When a workout is finished early, an undo card is displayed at the bottom: `"تم حفظ التمرين بنسبة X% ✓ - لو حابب تكمل تمرين، اضغط تراجع وسجّل عادي"`.
  - Tapping `"تراجع ↺"` instantly reopens the day, restores the card to in-progress status, and allows the user to continue checking sets with real-time percentage updates.
* **Unweighted Week Average & Completion**:
  - Week completion percentage is calculated as the plain, unweighted average of the 6 training days (`Day 4 Rest` is excluded).
  - A week is considered complete when all 6 training days have been finished (either via 100% completion or manual finish).
  - Finished week cards turn solid green (`#16A34A`) with a checkmark icon while continuing to show the real unweighted average (e.g. `74%` or `96%`).

---

### 4. Verification & Testing
* **Automated Unit Tests**:
  - Added test suite in `workout-progress.service.spec.ts` covering early manual finish at 90%, auto-finish at 100%, undo reopening, unweighted week average calculation, and week completion with mixed percentages.
  - 25/25 tests passing (`npm test -- --watch=false`).
* **Production Build Verification**:
  - Production build completed with 0 errors and 0 warnings (`npm run build`). Initial bundle transfer size: 78.94 kB.
* **Mobile Viewport Verification (390x844)**:
  - Verified across real browser sessions on mobile viewports with zero 404s or console errors.

---

## [1.2.0] - 7-Day Numbering Cycle, Centralized Completion Percentages, Arabic-Only & Streamlined 3-Tab Architecture

### 1. 7-Day Cycle & Mid-Week Rest Day
* **Removed Weekday Names**:
  - Eliminated all calendar weekday names (Saturday through Friday) and the automatic weekday detection logic.
  - Replaced the schedule with a fixed 7-day training cycle where Day 4 is the active recovery rest day:
    - **اليوم الأول (Day 1)**: دفع 1 / Push 1 (صدر وتراي)
    - **اليوم الثاني (Day 2)**: سحب 1 / Pull 1 (ظهر وباي)
    - **اليوم الثالث (Day 3)**: رجل 1 / Legs 1 (فخذ أمامي وسمانة)
    - **اليوم الرابع (Day 4)**: راحة واستشفاء / REST (مشي 30-45 دقيقة، 8-10 آلاف خطوة)
    - **اليوم الخامس (Day 5)**: دفع 2 / Push 2 (أكتاف وحجم تدريبي)
    - **اليوم السادس (Day 6)**: سحب 2 / Pull 2 (كثافة وسُمك الظهر)
    - **اليوم السابع (Day 7)**: رجل 2 / Legs 2 (فخذ خلفي وأرداف)
* **Arabic Week Labels**:
  - Weeks are labeled "الأسبوع الأول / الثاني / الثالث / الرابع".
  - On app open, Week 1 is pre-selected alongside the first unfinished day in the cycle.
* **Storage Version Migration (v1 -> v2)**:
  - Bumped storage prefix to `ironlog:v2:`.
  - Added automatic migration in `StorageService` that safely converts existing v1 logs without losing any recorded weights:
    - `push-1` / `sat` → `day-1`
    - `pull-1` / `sun` → `day-2`
    - `legs-1` / `mon` → `day-3`
    - `rest` / `fri` → `day-4`
    - `push-2` / `tue` → `day-5`
    - `pull-2` / `wed` → `day-6`
    - `legs-2` / `thu` → `day-7`
  - Fully migrates active month, archived months, and supplement checklists.

---

### 2. Standardized Completion Percentages & Done Styling
* **Centralized Logic (`WorkoutProgressService`)**:
  - **Exercise Progress**: `min(checkedSets, prescribedSets) / prescribedSets * 100`. Extra sets added by user never lower the percent and never exceed 100%.
  - **Day Progress**: `(totalCountedSets / totalPrescribedSets) * 100`, rounded. Day 4 (Rest day) returns `null` (no percent).
  - **Week Progress**: Plain average of the 6 training-day percentages (e.g. 100, 100, 100, 50, 0, 0 = 58%).
  - **States**:
    - Day state: not started (0%), in progress (1-99%), done (exactly 100%).
    - "Finish workout" button is active and green (`#16A34A`, "التمرين خلص ✓") ONLY when the day is at 100%.
    - Week state: done only when all 6 training days are at 100%.
* **Day Selector (4+3 Grid)**:
  - Row 1: Days 1 to 4; Row 2: Days 5 to 7.
  - Not started: white card, gray border, "0%".
  - In progress: white card, orange (`#F26B1D`) border, small orange progress bar, percent.
  - Done: solid green (`#16A34A`) background, white text, check icon and "تم".
  - Rest day: soft gray background with walk/bed icon and "راحة", no percent.
  - Selected day: dark ring outline (`ring-2 ring-[#111827] border-[#111827]`).
* **Week Selector (4 Cards)**:
  - Cards show week name, completion percentage, and thin progress bar.
  - Turns solid green with check icon and "الأسبوع تم ✓" when all 6 training days are 100%.
* **Workout Header Banner**:
  - Displays large progress bar with live completion percentage and exact counted/prescribed sets (e.g. "70% - خلصت 14 من 20 مجموعة").
  - On Rest day, displays friendly active recovery guidance.

---

### 3. Arabic Only & Self-Hosted Cairo Fonts
* **Total Arabic Localization**:
  - Removed language switcher, `I18nService`, `i18n.data.ts`, and English localization files.
  - Application defaults to `<html lang="ar" dir="rtl">`.
  - All UI strings, exercises, recipes, and supplements are exclusively in Arabic with authentic Egyptian gym terminology (بنش, باي, تراي, سكوات, سيت, تكرار).
  - Video search links query YouTube with the Arabic exercise name plus "شرح" (`encodeURIComponent(name.ar + ' شرح')`).
* **Self-Hosted Typography**:
  - Downloaded Cairo font files (400, 600, 700, 800, 900) into `public/fonts/`.
  - Configured `@font-face` rules in `src/styles.css` for 100% offline typography without external Google Fonts dependencies.
  - Removed Inter font completely.

---

### 4. Simplified 3-Tab Navigation & Pruning
* **Bottom Navigation**:
  - Bottom bar reduced to 3 primary tabs: **التمرين (Workout) · التمارين (Exercises) · الأكل (Food)**.
  - Removed Progress tab, body weight charts, body metrics form, and "workouts this week" card.
  - Retained per-exercise 4-week progression tables on individual exercise pages as an integral part of workout logging.
* **Deleted Legacy Artifacts**:
  - Deleted `src/app/pages/progress/`
  - Deleted `src/app/pages/credits/`
  - Deleted `src/app/components/backup-reminder/`
  - Deleted `src/app/services/metrics.service.ts`
  - Cleaned up obsolete models (`BodyMetric`, etc.).

---

### 5. Streamlined Settings View
* Settings trimmed to exactly two essential items:
  1. **شهر جديد**: Starts a new training month and archives the current cycle with one confirmation modal.
  2. **مسح كل البيانات**: Complete reset of all local storage and data with a two-step safety confirmation flow.
* Removed credits, license links, language toggle, units switch, and backup export/import tools.

---

## [1.1.0] - Image System Overhaul, Light Mode Only, UI Simplification & Athletic Redesign
* Diagnosed early Service Worker cache-first 404 issue.
* Downloaded 98 exercise demonstration photos (`0.jpg` and `1.jpg`) and 6 recipe photos locally into `public/images/`.
* Implemented `npm run images` and verification script `npm run check:images`.
* Removed dark mode completely; converted to warm light palette (`#FAFAF7`).
