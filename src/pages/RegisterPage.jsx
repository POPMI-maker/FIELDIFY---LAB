import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles, User } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import TextInput from '../components/forms/TextInput';
import EmailInput from '../components/forms/EmailInput';
import PasswordInput from '../components/forms/PasswordInput';
import DateTimeInput from '../components/forms/DateTimeInput';
import SelectDropdown from '../components/forms/SelectDropdown';
import RadioGroup from '../components/forms/RadioGroup';
import CheckboxInput from '../components/forms/CheckboxInput';
import { useAuth } from '../context/AuthContext';
import { CITIES_LIST, GENDER_OPTIONS } from '../utils/fieldAssets';
import {
  validateConfirmPassword,
  validateDateOfBirth,
  validateEmail,
  validateNotEmpty,
  validateOptionSelection,
  validatePassword,
  validateRegisterForm,
  validateUsername,
} from '../utils/validation';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { registerUser } = useAuth();

  const [values, setValues] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    dob: '',
    city: '',
    gender: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});

  const allowedGenderValues = GENDER_OPTIONS.map((item) => item.value);

  const validateSingle = (name, val, currentValues) => {
    switch (name) {
      case 'username':
        return validateUsername(val, { strictFormat: true });
      case 'email':
        return validateEmail(val);
      case 'password':
        return validatePassword(val, { requireComplexity: true });
      case 'confirmPassword':
        return validateConfirmPassword(currentValues.password, val);
      case 'dob':
        return validateDateOfBirth(val);
      case 'city':
        return validateOptionSelection(val, CITIES_LIST, 'City');
      case 'gender':
        return validateOptionSelection(val, allowedGenderValues, 'Gender');
      case 'agreeTerms':
        return validateNotEmpty(Boolean(val), 'Terms and Privacy agreement');
      default:
        return '';
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextVal = type === 'checkbox' ? checked : value;
    const nextState = { ...values, [name]: nextVal };
    setValues(nextState);

    if (errors[name]) {
      const updatedErr = validateSingle(name, nextVal, nextState);
      if (!updatedErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }

    if (name === 'password' && errors.confirmPassword && nextState.confirmPassword) {
      const confirmErr = validateConfirmPassword(nextVal, nextState.confirmPassword);
      if (!confirmErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy.confirmPassword;
          return copy;
        });
      }
    }
  };

  const handleBlur = (event) => {
    const { name, value, type, checked } = event.target;
    const currentVal = type === 'checkbox' ? checked : value;
    if (String(currentVal).length === 0 && !errors[name]) return;
    const fieldErr = validateSingle(name, currentVal, values);
    setErrors((prev) => ({ ...prev, [name]: fieldErr || undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateRegisterForm(values, {
      cities: CITIES_LIST,
      genders: allowedGenderValues,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const targetEl = document.querySelector(`[name="${firstErrorField}"]`);
      if (targetEl) targetEl.focus();
      return;
    }

    const result = registerUser(values);
    if (!result.ok) {
      setErrors({ [result.field || 'username']: result.message });
      return;
    }

    navigate('/login', {
      state: {
        registeredUsername: result.user.username,
        registrationSuccess: true,
      },
    });
  };

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#1C2A06]/20 bg-white shadow-xl dark:border-[#C9F31D]/25 dark:bg-[#13190C]">
        {/* Top Banner */}
        <div className="bg-lime-hero-dark px-6 py-8 text-[#F6FFD9] sm:px-10">
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#C9F31D]/40 bg-[#1C2A06]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#C9F31D]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            PLAYER ONBOARDING • 02/05
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Create Your FIELDIFY Athlete Profile
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#F6FFD9]/80">
            Complete your personal profile below to book futsal, badminton, basketball, tennis,
            volleyball, and swimming courts across major cities.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6 p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextInput
              id="reg-username"
              name="username"
              label="Username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. jordan_23"
              autoComplete="username"
              isIdentifier
              icon={User}
              required
              hint="Starts with a letter; 3–24 letters, numbers, dots, or underscores."
              error={errors.username}
            />

            <EmailInput
              id="reg-email"
              name="email"
              label="Email Address"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="jordan@fieldify.sport"
              autoComplete="email"
              required
              hint="Used for reservation receipts and schedule updates."
              error={errors.email}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <PasswordInput
              id="reg-password"
              name="password"
              label="Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a strong password"
              autoComplete="new-password"
              required
              hint="At least 8 characters with uppercase, lowercase, and a number."
              error={errors.password}
            />

            <PasswordInput
              id="reg-confirm-password"
              name="confirmPassword"
              label="Confirm Password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
              hint="Must match your chosen password exactly."
              error={errors.confirmPassword}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DateTimeInput
              id="reg-dob"
              name="dob"
              type="date"
              label="Date of Birth (DoB)"
              value={values.dob}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="bday"
              required
              hint="Athletes must be at least 13 years old."
              error={errors.dob}
            />

            <SelectDropdown
              id="reg-city"
              name="city"
              label="City"
              value={values.city}
              onChange={handleChange}
              onBlur={handleBlur}
              options={CITIES_LIST}
              placeholder="Select your primary city"
              icon={MapPin}
              required
              hint="Helps us highlight courts closest to your area."
              error={errors.city}
            />
          </div>

          <RadioGroup
            name="gender"
            label="Gender"
            options={GENDER_OPTIONS}
            value={values.gender}
            onChange={handleChange}
            required
            error={errors.gender}
          />

          <CheckboxInput
            id="reg-agree-terms"
            name="agreeTerms"
            checked={values.agreeTerms}
            onChange={handleChange}
            required
            label="I agree to FIELDIFY's Terms of Service and Venue Fair-Play Guidelines"
            description="Your personal details are used strictly for court reservations and check-in verification."
            error={errors.agreeTerms}
          />

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#1C2A06]/12 pt-5 sm:flex-row dark:border-[#C9F31D]/15">
            <p className="text-sm text-[#526633] dark:text-[#93A870]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-bold text-[#1C2A06] underline decoration-[#C9F31D] decoration-2 underline-offset-4 dark:text-[#C9F31D]"
              >
                Sign in here
              </Link>
            </p>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B0B0B] px-7 py-3 text-sm font-bold text-[#C9F31D] shadow-md transition hover:bg-[#1C2A06] sm:w-auto dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </PageLayout>
  );
}
