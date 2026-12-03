/**
 * FIELDIFY Pure JavaScript Form Validation Suite
 * Strictly implemented WITHOUT any regular expressions or pattern literals.
 *
 * Distinct Validation Categories Implemented:
 * 1. Non-Empty / Required Check across ALL form inputs (string trim & boolean check)
 * 2. Length & Character Composition Validation (Username alphanumeric/letter start, Password complexity)
 * 3. Structural Email Format Validation (indexOf, lastIndexOf, split, character inspection)
 * 4. Cross-Field Equality Validation (Password vs Confirm Password match)
 * 5. Calendar Age & Date Range Validation (Date of Birth minimum age 13, non-future date)
 * 6. Real-Time Future Schedule & Operating Hours Validation (Booking datetime & slot conflict check)
 * 7. Option Membership & Policy Consent Validation (Dropdown, Radio, and Checkbox verification)
 */

function isAsciiLetter(char) {
  if (!char || char.length === 0) return false;
  const code = char.charCodeAt(0);
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

function isAsciiDigit(char) {
  if (!char || char.length === 0) return false;
  const code = char.charCodeAt(0);
  return code >= 48 && code <= 57;
}

function isAllowedUsernameChar(char) {
  return isAsciiLetter(char) || isAsciiDigit(char) || char === '_' || char === '.';
}

export function validateNotEmpty(value, fieldLabel = 'This field') {
  if (typeof value === 'boolean') {
    return value ? '' : `${fieldLabel} must be checked to continue.`;
  }
  if (value === null || value === undefined || String(value).trim().length === 0) {
    return `${fieldLabel} cannot be empty.`;
  }
  return '';
}

export function validateUsername(username, { strictFormat = true } = {}) {
  const emptyError = validateNotEmpty(username, 'Username');
  if (emptyError) return emptyError;

  const trimmed = String(username).trim();
  if (trimmed.includes(' ')) {
    return 'Username cannot contain spaces.';
  }
  if (trimmed.length < 3) {
    return 'Username must be at least 3 characters long.';
  }
  if (trimmed.length > 24) {
    return 'Username cannot exceed 24 characters.';
  }

  if (strictFormat) {
    if (!isAsciiLetter(trimmed[0])) {
      return 'Username must start with a letter (A-Z or a-z).';
    }
    for (const ch of trimmed) {
      if (!isAllowedUsernameChar(ch)) {
        return 'Username can only contain letters, numbers, dots (.), or underscores (_).';
      }
    }
  }

  return '';
}

export function validateEmail(email) {
  const emptyError = validateNotEmpty(email, 'Email address');
  if (emptyError) return emptyError;

  const trimmed = String(email).trim();
  if (trimmed.includes(' ')) {
    return 'Email address cannot contain spaces.';
  }

  const atFirst = trimmed.indexOf('@');
  const atLast = trimmed.lastIndexOf('@');

  if (atFirst <= 0 || atFirst !== atLast) {
    return 'Email address must include a single "@" symbol after the account name.';
  }

  const localPart = trimmed.slice(0, atFirst);
  const domainPart = trimmed.slice(atFirst + 1);

  if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
    return 'The part before "@" cannot start, end, or repeat dots.';
  }

  if (domainPart.length < 4 || !domainPart.includes('.')) {
    return 'Email domain must include a valid domain extension (for example, .com).';
  }

  if (
    domainPart.startsWith('.') ||
    domainPart.endsWith('.') ||
    domainPart.startsWith('-') ||
    domainPart.endsWith('-') ||
    domainPart.includes('..')
  ) {
    return 'Email domain has an invalid dot or hyphen placement.';
  }

  const lastDotIndex = domainPart.lastIndexOf('.');
  const topLevelDomain = domainPart.slice(lastDotIndex + 1);
  if (topLevelDomain.length < 2) {
    return 'Top-level domain must be at least 2 letters long.';
  }

  for (const ch of topLevelDomain) {
    if (!isAsciiLetter(ch)) {
      return 'Top-level domain can only contain letters.';
    }
  }

  return '';
}

export function validatePassword(password, { requireComplexity = true } = {}) {
  const emptyError = validateNotEmpty(password, 'Password');
  if (emptyError) return emptyError;

  const raw = String(password);
  const minLen = requireComplexity ? 8 : 6;
  if (raw.length < minLen) {
    return `Password must be at least ${minLen} characters long.`;
  }

  if (requireComplexity) {
    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;

    for (const ch of raw) {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) hasUpper = true;
      else if (code >= 97 && code <= 122) hasLower = true;
      else if (code >= 48 && code <= 57) hasDigit = true;
    }

    if (!hasUpper || !hasLower || !hasDigit) {
      return 'Password must include at least one uppercase letter, one lowercase letter, and one number.';
    }
  }

  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  const emptyError = validateNotEmpty(confirmPassword, 'Confirm password');
  if (emptyError) return emptyError;

  if (String(password) !== String(confirmPassword)) {
    return 'Confirmation password does not match your password.';
  }

  return '';
}

export function validateDateOfBirth(dob) {
  const emptyError = validateNotEmpty(dob, 'Date of birth');
  if (emptyError) return emptyError;

  const birthDate = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) {
    return 'Please select a valid calendar date of birth.';
  }

  const today = new Date();
  if (birthDate.getTime() > today.getTime()) {
    return 'Date of birth cannot be in the future.';
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  if (age < 13) {
    return 'You must be at least 13 years old to register an account.';
  }
  if (age > 100) {
    return 'Please enter a valid date of birth (maximum age 100 years).';
  }

  return '';
}

export function validateOptionSelection(value, allowedValues, fieldLabel) {
  const emptyError = validateNotEmpty(value, fieldLabel);
  if (emptyError) return emptyError;

  if (Array.isArray(allowedValues) && allowedValues.length > 0 && !allowedValues.includes(value)) {
    return `Please choose a valid ${fieldLabel.toLowerCase()} from the list.`;
  }

  return '';
}

export function validateLoginForm(values) {
  const errors = {};
  const usernameErr = validateUsername(values.username, { strictFormat: false });
  if (usernameErr) errors.username = usernameErr;

  const passwordErr = validatePassword(values.password, { requireComplexity: false });
  if (passwordErr) errors.password = passwordErr;

  return errors;
}

export function validateRegisterForm(values, { cities = [], genders = [] } = {}) {
  const errors = {};

  const usernameErr = validateUsername(values.username, { strictFormat: true });
  if (usernameErr) errors.username = usernameErr;

  const emailErr = validateEmail(values.email);
  if (emailErr) errors.email = emailErr;

  const passwordErr = validatePassword(values.password, { requireComplexity: true });
  if (passwordErr) errors.password = passwordErr;

  const confirmErr = validateConfirmPassword(values.password, values.confirmPassword);
  if (confirmErr) errors.confirmPassword = confirmErr;

  const dobErr = validateDateOfBirth(values.dob);
  if (dobErr) errors.dob = dobErr;

  const cityErr = validateOptionSelection(values.city, cities, 'City');
  if (cityErr) errors.city = cityErr;

  const genderErr = validateOptionSelection(values.gender, genders, 'Gender');
  if (genderErr) errors.gender = genderErr;

  const termsErr = validateNotEmpty(Boolean(values.agreeTerms), 'Terms and Privacy agreement');
  if (termsErr) errors.agreeTerms = termsErr;

  return errors;
}

export function validateBookingForm(values, { allowedFieldIds = [], allowedSlots = [], isSlotTaken } = {}) {
  const errors = {};

  const fieldErr = validateOptionSelection(values.fieldId, allowedFieldIds, 'Sports field');
  if (fieldErr) errors.fieldId = fieldErr;

  const dateTimeEmptyErr = validateNotEmpty(values.reservationDateTime, 'Booking date and time');
  if (dateTimeEmptyErr) {
    errors.reservationDateTime = dateTimeEmptyErr;
  } else {
    const parsedDateTime = new Date(values.reservationDateTime);
    if (Number.isNaN(parsedDateTime.getTime())) {
      errors.reservationDateTime = 'Please enter a valid booking date and time.';
    } else {
      const hour = parsedDateTime.getHours();
      if (hour < 7 || hour > 21) {
        errors.reservationDateTime = 'Bookings are available between 07:00 and 21:00 start time.';
      }
    }
  }

  const slotErr = validateOptionSelection(values.timeSlot, allowedSlots, 'Time slot');
  if (slotErr) {
    errors.timeSlot = slotErr;
  } else if (values.reservationDateTime) {
    const datePart = String(values.reservationDateTime).split('T')[0];
    const slotStartText = String(values.timeSlot).split('-')[0].trim();
    const scheduledStart = new Date(`${datePart}T${slotStartText}:00`);
    const now = new Date();

    if (!Number.isNaN(scheduledStart.getTime()) && scheduledStart.getTime() <= now.getTime()) {
      errors.timeSlot = 'Selected date and time slot has already passed. Please choose a future slot.';
    } else if (
      typeof isSlotTaken === 'function' &&
      values.fieldId &&
      isSlotTaken(values.fieldId, datePart, values.timeSlot)
    ) {
      errors.timeSlot = 'This field is already reserved for the selected date and time slot.';
    }
  }

  const notesEmptyErr = validateNotEmpty(values.notes, 'Additional notes');
  if (notesEmptyErr) {
    errors.notes = notesEmptyErr;
  } else if (String(values.notes).trim().length < 3) {
    errors.notes = 'Additional notes must be at least 3 characters (or write "None").';
  } else if (String(values.notes).trim().length > 250) {
    errors.notes = 'Additional notes cannot exceed 250 characters.';
  }

  const policyErr = validateNotEmpty(Boolean(values.agreePolicy), 'Venue booking policy confirmation');
  if (policyErr) errors.agreePolicy = policyErr;

  return errors;
}
