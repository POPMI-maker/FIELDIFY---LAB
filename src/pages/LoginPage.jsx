import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, User } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import TextInput from '../components/forms/TextInput';
import PasswordInput from '../components/forms/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm, validatePassword, validateUsername } from '../utils/validation';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser } = useAuth();

  const registeredUsername = location.state?.registeredUsername || '';
  const registrationSuccess = Boolean(location.state?.registrationSuccess);

  const [values, setValues] = useState({
    username: registeredUsername,
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateSingleField = (name, val) => {
    if (name === 'username') return validateUsername(val, { strictFormat: false });
    if (name === 'password') return validatePassword(val, { requireComplexity: false });
    return '';
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      const updatedErr = validateSingleField(name, value);
      if (!updatedErr) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!touched[name] && String(value).length === 0) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateSingleField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError || undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateLoginForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({ username: true, password: true });
      const firstInvalidName = Object.keys(validationErrors)[0];
      const targetEl = document.querySelector(`[name="${firstInvalidName}"]`);
      if (targetEl) targetEl.focus();
      return;
    }

    const result = loginUser(values);
    if (!result.ok) {
      setErrors({ [result.field || 'password']: result.message });
      return;
    }

    // Redirect to Home Page once user logged in
    navigate('/');
  };

  const fillDemoCredentials = () => {
    setValues({
      username: 'alex_court',
      password: 'Password123',
    });
    setErrors({});
  };

  return (
    <PageLayout>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#1C2A06]/20 bg-white shadow-xl lg:grid-cols-12 dark:border-[#C9F31D]/25 dark:bg-[#13190C]">
        {/* Editorial Lime Brand Panel */}
        <div className="bg-lime-hero-dark relative flex flex-col justify-between p-8 text-[#F6FFD9] lg:col-span-5 lg:p-10">
          <div>
            <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#C9F31D]/35 bg-[#1C2A06]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#C9F31D]">
              MEMBER ACCESS • 01/05
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Step Onto the Court Faster.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#F6FFD9]/80">
              Sign in to browse verified sports facilities, check real-time court slots, and
              manage all your upcoming reservations in one place.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            <div className="rounded-2xl border border-[#C9F31D]/25 bg-[#0B0B0B]/60 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#C9F31D]">
                  QUICK DEMO ACCESS
                </span>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="font-mono-tech rounded-lg bg-[#C9F31D] px-2.5 py-1 text-[11px] font-bold text-[#0B0B0B] transition hover:bg-[#d8fa4b]"
                >
                  Auto-Fill
                </button>
              </div>
              <p className="mt-2 text-xs text-[#F6FFD9]/75">
                Testing the platform? Click Auto-Fill or enter your registered username and
                password to sign in immediately.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#F6FFD9]/75">
              <ShieldCheck className="h-4 w-4 text-[#C9F31D]" aria-hidden="true" />
              <span>Seamless booking experience across desktop and mobile.</span>
            </div>
          </div>
        </div>

        {/* Sign-In Form Section */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B0B0B] dark:text-[#F6FFD9]">
              Welcome Back to FIELDIFY
            </h2>
            <p className="mt-1 text-sm text-[#526633] dark:text-[#93A870]">
              Enter your account credentials below to access the court catalog.
            </p>
          </div>

          {registrationSuccess && (
            <div
              role="status"
              className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#1C2A06]/25 bg-[#C9F31D]/30 p-3.5 text-xs font-semibold text-[#1C2A06] dark:border-[#C9F31D]/40 dark:bg-[#1C2A06] dark:text-[#C9F31D]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Registration complete! Your username has been filled in—enter your password to sign
                in.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <TextInput
              id="login-username"
              name="username"
              label="Username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your username"
              autoComplete="username"
              isIdentifier
              icon={User}
              required
              hint="3–24 characters without spaces."
              error={errors.username}
            />

            <PasswordInput
              id="login-password"
              name="password"
              label="Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              hint="Minimum 6 characters."
              error={errors.password}
            />

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B0B0B] px-6 py-3 text-sm font-bold text-[#C9F31D] shadow-md transition hover:bg-[#1C2A06] dark:bg-[#C9F31D] dark:text-[#0B0B0B] dark:hover:bg-[#d8fa4b]"
            >
              <span>Sign In to FIELDIFY</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#526633] dark:text-[#93A870]">
            New to FIELDIFY?{' '}
            <Link
              to="/register"
              className="font-bold text-[#1C2A06] underline decoration-[#C9F31D] decoration-2 underline-offset-4 hover:text-[#0B0B0B] dark:text-[#C9F31D] dark:hover:text-[#F6FFD9]"
            >
              Create an athlete account
            </Link>
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
