import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  HeartHandshake,
  Info,
  Loader2,
  Lock,
  LogIn,
  Mail,
  Store,
} from 'lucide-react';
import RoleSelector from '../components/RoleSelector';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
  const { currentUser, loginUser, loginAsDemo, logoutUser } = useAuth();
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Donor',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateForm = () => {
    const errors = {};
    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      errors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (!formData.role) {
      errors.role = 'Please select your account role.';
    }

    return errors;
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please correct the errors below before signing in.');
      return;
    }

    setIsSubmitting(true);

    redirectTimerRef.current = setTimeout(() => {
      const result = loginUser({
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      setIsSubmitting(false);

      if (!result.ok) {
        setFormError(result.error);
        return;
      }

      setSuccessMessage(
        `Signed in as ${result.user.name} (${result.user.role}) in Demo Mode. Redirecting...`
      );

      redirectTimerRef.current = setTimeout(() => {
        navigate('/browse');
      }, 800);
    }, 350);
  };

  const handleQuickDemoLogin = (role) => {
    setFormError('');
    setFieldErrors({});
    setIsSubmitting(true);

    redirectTimerRef.current = setTimeout(() => {
      const result = loginAsDemo(role);
      setIsSubmitting(false);

      if (!result.ok) {
        setFormError(result.error);
        return;
      }

      setSuccessMessage(
        `Demo session started as ${result.user.name} (${result.user.role}). Redirecting...`
      );

      redirectTimerRef.current = setTimeout(() => {
        navigate('/browse');
      }, 800);
    }, 300);
  };

  if (currentUser && !successMessage) {
    return (
      <section className="auth-page">
        <div className="auth-container">
          <div className="auth-card active-session-box">
            <div className="auth-header">
              <span className="auth-icon-badge" aria-hidden="true">
                <CheckCircle2 size={24} />
              </span>
              <h1>You’re Signed In</h1>
              <p>Your local demo session is currently active.</p>
            </div>

            <div className="active-session-meta">
              <div>
                <strong>Name:</strong> {currentUser.name}
              </div>
              <div>
                <strong>Email:</strong> {currentUser.email}
              </div>
              <div>
                <strong>Role:</strong> {currentUser.role}
              </div>
            </div>

            <div className="active-session-actions">
              <Link to="/browse" className="btn btn-primary">
                Browse Available Food
              </Link>
              <Link to="/dashboard" className="btn btn-outline">
                Open {currentUser.role} Dashboard Preview
              </Link>
              <button type="button" className="btn btn-outline" onClick={logoutUser}>
                Log Out / Switch Demo Account
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="auth-icon-badge" aria-hidden="true">
              <LogIn size={24} />
            </span>
            <h1>Welcome Back</h1>
            <p>Sign in to manage surplus food donations or claim available listings.</p>
          </div>

          <div className="auth-demo-banner">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Local Demo Login:</strong> Sign-in is simulated using browser{' '}
              <code>localStorage</code>. Real Firebase Authentication is not enabled yet.
            </div>
          </div>

          {formError && (
            <div className="auth-alert auth-alert-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {successMessage && (
            <div className="auth-alert auth-alert-success" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>{successMessage}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className="form-input-wrap">
                <Mail size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className={fieldErrors.email ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
                  autoComplete="email"
                />
              </div>
              {fieldErrors.email && (
                <p id="login-email-error" className="field-error" role="alert">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="form-input-wrap">
                <Lock size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  className={`has-toggle ${fieldErrors.password ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p id="login-password-error" className="field-error" role="alert">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <RoleSelector
              selectedRole={formData.role}
              onChange={(role) => handleFieldChange('role', role)}
              error={fieldErrors.role}
              idPrefix="login-role"
            />

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-submit-btn"
              disabled={isSubmitting || Boolean(successMessage)}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <LogIn size={18} aria-hidden="true" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Instant Demo Login Flow */}
          <div className="demo-divider">
            <span>Or Try Instant Demo</span>
          </div>

          <div className="demo-login-box">
            <p className="demo-login-title">1-Click Demo Login (No Sign-Up Required)</p>
            <p className="demo-login-sub">
              Preview FoodLoop as a sample Donor or Receiver using pre-seeded demo profiles.
            </p>
            <div className="demo-login-buttons">
              <button
                type="button"
                className="btn btn-outline demo-role-btn"
                onClick={() => handleQuickDemoLogin('Donor')}
                disabled={isSubmitting || Boolean(successMessage)}
              >
                <strong>
                  <Store size={15} className="text-green" aria-hidden="true" />
                  Demo Donor
                </strong>
                <span>GreenLeaf Kitchen</span>
              </button>

              <button
                type="button"
                className="btn btn-outline demo-role-btn"
                onClick={() => handleQuickDemoLogin('Receiver')}
                disabled={isSubmitting || Boolean(successMessage)}
              >
                <strong>
                  <HeartHandshake size={15} className="text-green" aria-hidden="true" />
                  Demo Receiver
                </strong>
                <span>CareBridge NGO</span>
              </button>
            </div>
          </div>

          <p className="auth-footer-switch">
            New to FoodLoop? <Link to="/register">Create a free demo account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;