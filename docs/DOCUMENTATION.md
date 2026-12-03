# FIELDIFY Website Documentation

This document explains:
1. **Every page in general and the purpose of each page**
2. **Form validations implemented across the application (without regular expressions)**
3. **Assets and references taken from the internet**

---

## 1. Pages & Their Purpose

All five pages use a consistent layout architecture (`src/components/layout/PageLayout.jsx`) composed of the persistent top **Navbar** (brand identity, page links, active reservation badge, global Light/Dark theme switch, and authentication controls) and the main **Content** view.

| Page | Route | General Description & Purpose |
| :--- | :--- | :--- |
| **Login Page** | `/login` | Authenticates existing members via `Username` and `Password` form inputs. Displays specific inline error messages when any validation fails or when a password does not match a registered account. Includes a quick demo auto-fill helper and redirects the user straight to the **Home Page (`/`)** upon login. |
| **Register Page** | `/register` | Collects essential personal customer information: **Username**, **Email**, **Password**, **Confirm Password**, **Date of Birth (DoB)**, **City** (Dropdown), **Gender** (Radio buttons), and **Terms Agreement** (Checkbox). Displays clear validation errors for invalid inputs, prevents duplicate accounts, saves registered users, and navigates to `/login` with the username pre-filled. |
| **Home Page** | `/` | Main hub of the application that fetches and displays all available sports facilities from `https://69dc4e1d84f912a264038ab5.mockapi.io/api/v1/fields`. Every court card shows its **name**, **location**, **price**, **rating**, and **sport type**, plus a **Book Court** button redirecting to `/booking?fieldId=<id>`. Features real-time **search by field name** and **filtering by sport type via Dropdown**. |
| **Booking Page** | `/booking` | Organizes sports court reservations cleanly. Users choose a **field from a list**, pick a **booking date & check-in time** (`datetime-local`), select an **available 1-hour time slot**, enter **additional notes** (`textarea`), and confirm venue rules (`checkbox`). Displays a live **Selected Facility Preview** (name, location, rating, price, and schedule summary). Submitting the form shows a **Confirmation Screen** with full booking details and buttons to **View Booking History** or **Make Another Reservation**. |
| **History Page** | `/history` | Displays the user's complete booking records. At the top, summary cards report **Total**, **Active**, and **Completed** reservations. Filter tabs switch between **All**, **Active**, and **Completed** records. Reservation status is dynamically determined by comparing the current date/time against the reservation end time—once passed, the booking automatically counts as **Completed**. Each card shows **field name**, **location**, **date**, **time**, **price**, **notes**, and a **status indicator**. When empty, a friendly message and a **Browse Available Fields** button are shown. |

---

## 2. Form Validations Implemented (Zero Regular Expressions)

All form validations are implemented in `src/utils/validation.js` **strictly without regular expressions** (`RegExp` objects, `/.../` literals, and HTML `pattern` attributes are never used). Seven distinct validation types are enforced across the application's forms:

1. **Non-Empty Validation (Required on All Form Inputs)**
   - **Applied to**: Every field in Login (`username`, `password`), Register (`username`, `email`, `password`, `confirmPassword`, `dob`, `city`, `gender`, `agreeTerms`), and Booking (`fieldId`, `reservationDateTime`, `timeSlot`, `notes`, `agreePolicy`).
   - **Mechanism**: Checks `String(value).trim().length === 0` for text/select/date/textarea/radio inputs and `Boolean(value) === false` for required checkboxes.
2. **Username Length & Character Code Validation**
   - **Applied to**: Login & Register `username`.
   - **Mechanism**: Ensures no whitespace (`!includes(' ')`), enforces `3–24` character length, checks that the first character is an ASCII letter via `charCodeAt(0)`, and verifies every character is alphanumeric, `.`, or `_`.
3. **Password Strength & Character Composition Validation**
   - **Applied to**: Register `password` (and minimum length check on Login `password`).
   - **Mechanism**: Requires at least 8 characters and loops through each character's ASCII code (`charCodeAt(0)`) to verify at least one uppercase letter (`65–90`), one lowercase letter (`97–122`), and one digit (`48–57`).
4. **Structural Email Validation**
   - **Applied to**: Register `email`.
   - **Mechanism**: Uses `includes`, `indexOf('@')`, `lastIndexOf('@')`, `slice`, `startsWith`, and `endsWith` to verify a single `@` symbol, valid local part and domain structure, absence of spaces or `'..'`, and a letter-only top-level domain of at least 2 characters.
5. **Cross-Field Password Matching Validation**
   - **Applied to**: Register `confirmPassword`.
   - **Mechanism**: Checks `String(password) === String(confirmPassword)` to ensure both password entries are identical.
6. **Date of Birth & Minimum Age Validation**
   - **Applied to**: Register `dob`.
   - **Mechanism**: Parses the selected date with `new Date()`, blocks future dates, and calculates exact calendar age to require users to be between **13 and 100 years old**.
7. **Future Booking Schedule, Operating Hours & Slot Conflict Validation**
   - **Applied to**: Booking `fieldId`, `reservationDateTime`, `timeSlot`, `notes`, and `agreePolicy`.
   - **Mechanism**: Validates operating hours (`07:00–21:00` start hour), compares the scheduled timestamp against `new Date()` so past dates/slots cannot be booked, checks active reservations to prevent double-booking the same court and slot, validates `notes` length (`3–250` characters), and verifies valid option list membership.

---

## 3. Internet Assets & External References

- **Public Sports Fields API**:
  - `https://69dc4e1d84f912a264038ab5.mockapi.io/api/v1/fields`
- **Unsplash Court Photography**:
  - Futsal Pitch: `https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80`
  - Basketball Court: `https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80`
  - Badminton Hall: `https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80`
  - Tennis Court: `https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80`
  - Volleyball Court: `https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=900&q=80`
  - Swimming Pool: `https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?auto=format&fit=crop&w=900&q=80`
  - Multi-Sport Arena: `https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80`
- **Fonts**:
  - Google Fonts: `Plus Jakarta Sans` and `JetBrains Mono` (`https://fonts.google.com`)
- **Icons**:
  - `lucide-react` (`https://lucide.dev`)
- **Color Palette Inspiration**:
  - *Lime — Folder Paper 30 (4 Stops: `#0B0B0B`, `#1C2A06`, `#C9F31D`, `#F6FFD9`)*
