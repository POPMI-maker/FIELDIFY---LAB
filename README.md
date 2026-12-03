# FIELDIFY — Seamless Sports Field Rental Platform

**FIELDIFY** is a modern sports facility discovery and court reservation web application built with **React (JSX) + TailwindCSS + Vite**. It provides athletes and teams with a clean, responsive catalog to browse verified sports courts, filter facilities in real time, submit reservations with live previews, and track upcoming or completed sessions across both **Light** and **Dark** themes.

---

## Color System & Visual Direction

The interface palette is derived from the **Lime (Folder Paper 30 — 4 Stops, 180°)** color specification:

| Stop | Hex | RGB | Role in FIELDIFY |
| :--- | :--- | :--- | :--- |
| **0%** | `#0B0B0B` | `rgb(11, 11, 11)` | Obsidian carbon canvas (Dark Mode), primary buttons, high-contrast typography |
| **33%** | `#1C2A06` | `rgb(28, 42, 6)` | Deep forest moss surfaces, secondary badges, active borders, Light Mode accent |
| **67%** | `#C9F31D` | `rgb(201, 243, 29)` | Volt electric lime primary CTAs, active status pills, dark-mode interactive highlights |
| **100%** | `#F6FFD9` | `rgb(246, 255, 217)` | Soft lime paper canvas (Light Mode), dark-mode primary typography, subtle card tints |

Theme state (`light` and `dark`) is managed globally via React Context (`src/context/ThemeContext.jsx`), persisted in `localStorage`, and synchronized with `<meta name="color-scheme">` and CSS `color-scheme` to prevent flash of un-themed content (FOUC) and adapt native browser controls.

---

## Project Directory Structure

```text
FIELDIFY - LAB/
├── docs/
│   └── DOCUMENTATION.md              # Standalone detailed project documentation
├── src/
│   ├── components/
│   │   ├── booking/
│   │   │   ├── BookingConfirmation.jsx
│   │   │   └── BookingHistoryCard.jsx
│   │   ├── fields/
│   │   │   ├── FieldCard.jsx
│   │   │   ├── FieldPreviewCard.jsx
│   │   │   └── SportBadge.jsx
│   │   ├── forms/                    # All 8 required form control components
│   │   │   ├── CheckboxInput.jsx
│   │   │   ├── DateTimeInput.jsx
│   │   │   ├── EmailInput.jsx
│   │   │   ├── PasswordInput.jsx
│   │   │   ├── RadioGroup.jsx
│   │   │   ├── SelectDropdown.jsx
│   │   │   ├── TextAreaInput.jsx
│   │   │   └── TextInput.jsx
│   │   └── layout/
│   │       ├── Footer.jsx
│   │       ├── Navbar.jsx
│   │       └── PageLayout.jsx        # Shared Navbar + Content + Footer layout
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── BookingContext.jsx
│   │   └── ThemeContext.jsx          # Global Light/Dark Theme Context
│   ├── pages/
│   │   ├── BookingPage.jsx
│   │   ├── HistoryPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── services/
│   │   └── fieldService.js           # Public MockAPI Fetch integration
│   ├── utils/
│   │   ├── fieldAssets.js
│   │   ├── formatters.js
│   │   └── validation.js             # 100% Regex-free form validation logic
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 1. Overview & Purpose of Every Page

Every page shares a unified `PageLayout` structure containing the sticky top `Navbar` (navigation links, active reservation counter, Light/Dark mode toggle, and authentication actions), main `Content` container, and `Footer`.

### 1.1 Login Page (`/login`)
- **General Overview**: Provides existing customers and demo testers with a clean, distraction-free authentication screen alongside a quick demo auto-fill card.
- **Purpose**: Authenticates the user via `Username` and `Password` form components, displays clear inline validation and credential feedback, stores the active member session, and automatically redirects the authenticated user to the **Home Page (`/`)**.

### 1.2 Register Page (`/register`)
- **General Overview**: Onboarding page for new athletes joining the FIELDIFY platform.
- **Purpose**: Collects essential personal customer details—**Username**, **Email Address**, **Password**, **Confirm Password**, **Date of Birth (DoB)**, **City** (Dropdown), **Gender** (Radio buttons), and **Terms & Fair-Play Consent** (Checkbox). Validates every field with clear error messages, prevents duplicate usernames or emails, persists the new account, and guides the user directly to sign in.

### 1.3 Home Page (`/`)
- **General Overview**: Serves as the central hub and digital sports facility catalog of FIELDIFY.
- **Purpose**: Fetches and displays all available sports fields from the public API (`https://69dc4e1d84f912a264038ab5.mockapi.io/api/v1/fields`). Each facility card presents the **field name**, **location**, **hourly price**, **rating**, and **sport type**, accompanied by a **"Book Court"** button that redirects directly to `/booking?fieldId=<id>` with that facility pre-selected. Includes a real-time **Search Bar** (filters fields by name) and a **Sport Type Dropdown** (filters fields by sport category).

### 1.4 Booking Page (`/booking`)
- **General Overview**: Interactive court reservation workspace paired with a sticky live facility preview card.
- **Purpose**: Enables users to select a sports field from a dropdown list, pick a **booking date & check-in time** (`datetime-local` input), select an **available 1-hour time slot** (with visual slot chips and conflict detection), enter **additional notes** (`textarea`), and confirm venue rules (`checkbox`). Alongside the form, a **Selected Facility Preview** dynamically shows the chosen court's **name**, **location**, **rating**, **price**, and live reservation summary. Submitting a valid reservation transitions to a **Booking Confirmation** screen displaying the booking reference and details, with actions to **View Booking History** or **Make Another Reservation**.

### 1.5 History Page (`/history`)
- **General Overview**: Complete personal reservation log organized with summary metrics and status filter tabs.
- **Purpose**: Displays a top summary of **Total Bookings**, **Active Reservations**, and **Completed Sessions**, plus interactive tabs to filter by **All**, **Active**, or **Completed**. Reservation status is evaluated dynamically against the current system date and time—once the current time passes a reservation's scheduled end time, its status automatically updates from **Active** to **Completed**. Each booking card displays the **field name**, **location**, **date**, **time slot**, **price**, **notes**, and a **visual status badge**. When no bookings exist, a friendly empty-state message is displayed with a **"Browse Available Fields"** button (plus a one-click sample history loader for quick testing).

---

## 2. Form Input Components & Non-Regex Validation Suite

### 2.1 All 8 Required Input Types Implemented
1. **Text Input** (`src/components/forms/TextInput.jsx`) — Login & Register `username`
2. **Password Input** (`src/components/forms/PasswordInput.jsx`) — Login `password`, Register `password` & `confirmPassword` (includes accessible show/hide toggle)
3. **Email Input** (`src/components/forms/EmailInput.jsx`) — Register `email`
4. **Datetime Input** (`src/components/forms/DateTimeInput.jsx`) — Booking `reservationDateTime` (`type="datetime-local"`) and Register `dob` (`type="date"`)
5. **Text Area Input** (`src/components/forms/TextAreaInput.jsx`) — Booking `notes` (with live character counter)
6. **Radio Button** (`src/components/forms/RadioGroup.jsx`) — Register `gender`
7. **Checkbox** (`src/components/forms/CheckboxInput.jsx`) — Register `agreeTerms` and Booking `agreePolicy`
8. **Dropdown / Select** (`src/components/forms/SelectDropdown.jsx`) — Home `sportType` filter, Register `city`, Booking `fieldId` & `timeSlot`

### 2.2 Validations Implemented (Strictly Without Regular Expressions)
All validation logic resides in `src/utils/validation.js` and is built **100% without regular expressions** (`RegExp`, `/pattern/`, `.test()`, `.match()`, and HTML `pattern` attributes are completely avoided). Instead, string inspection methods (`trim`, `includes`, `indexOf`, `lastIndexOf`, `slice`, `split`, `startsWith`, `endsWith`), ASCII character code checks (`charCodeAt`), array membership (`includes`), and `Date` timestamp comparisons are used across **seven distinct validation categories**:

1. **Mandatory Non-Empty Validation (All Form Inputs)**:
   - Every input field across the Login, Register, and Booking forms is checked so no field can be submitted empty (`String(value).trim().length === 0` for text/select/date/textarea/radio and `Boolean(value) === false` for required checkboxes).
2. **Username Length & Character Code Validation**:
   - Verifies that usernames contain no spaces (`!trimmed.includes(' ')`), measure between 3 and 24 characters, start with an ASCII letter (`charCodeAt` in `65..90` or `97..122`), and contain only letters, digits (`48..57`), dots (`.`), or underscores (`_`).
3. **Password Length & Complexity Composition Validation**:
   - Iterates character-by-character using `charCodeAt(0)` to ensure registration passwords are at least 8 characters long and contain at least one uppercase letter (`A–Z`), one lowercase letter (`a–z`), and one numeric digit (`0–9`).
4. **Structural Email Format Validation**:
   - Validates email structure without regex by checking for zero spaces, a single `@` symbol (`indexOf('@') > 0 && indexOf('@') === lastIndexOf('@')`), valid dot/hyphen placement in the local and domain segments, no consecutive dots (`'..'`), and a letter-only top-level domain of at least 2 characters.
5. **Cross-Field Equality Validation (Confirm Password)**:
   - Compares `confirmPassword` strictly against `password` (`String(password) === String(confirmPassword)`) so mismatched passwords produce an immediate, descriptive error.
6. **Calendar Age & Date Range Validation (Date of Birth)**:
   - Parses `dob` via `new Date()`, rejects future dates, and computes exact calendar age using year, month, and day comparisons to ensure the user is at least **13 years old** (and ≤ 100 years old).
7. **Future Schedule, Operating Window & Double-Booking Validation (Booking Date & Time Slot)**:
   - Validates that the selected check-in hour falls within venue operating hours (`07:00` – `21:00` start time), ensures the combined reservation date and time slot is strictly in the future compared to `new Date()`, prevents reserving an already-active slot for the same court and date, enforces note length bounds (`3–250` characters), and verifies valid dropdown/radio membership and policy checkbox consent.

---

## 3. Assets & External References

All external data sources, photography, typography, icons, and color references used in FIELDIFY are credited below:

1. **Sports Fields Data API**:
   - FIELDIFY Public MockAPI Endpoint: `https://69dc4e1d84f912a264038ab5.mockapi.io/api/v1/fields`
2. **Color Palette Reference**:
   - *Folder Papers — Lime (No. 30, Marble 4 Stops 180°)* color card (`#0B0B0B`, `#1C2A06`, `#C9F31D`, `#F6FFD9`).
3. **Sports Facility Photography (Unsplash License — Free to use)**:
   - **Futsal Pitch**: `https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Basketball Court Arena**: `https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Badminton Court & Shuttlecock**: `https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Championship Tennis Court**: `https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Volleyball Match Court**: `https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Olympic Lap Swimming Pool**: `https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=900&q=80` (Unsplash)
   - **Multi-Sport Athletic Arena**: `https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80` (Unsplash)
4. **Typography & Iconography**:
   - **Plus Jakarta Sans** & **JetBrains Mono** — Google Fonts (`https://fonts.google.com`)
   - **Lucide React Icons** — Open-source ISC icon library (`https://lucide.dev`)

---

## Running the Project Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```
