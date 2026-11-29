import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import RoleSelector from '../components/RoleSelector';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register() {
  const { currentUser, registerUser, logoutUser } = useAuth();
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Donor',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateForm = () => {
    const errors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      errors.name = 'Full name or organization name is required.';
    } else if (trimmedName.length < 2) {
      errors.name = 'Name must be at least 2 characters long.';
    }

    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address (e.g., name@example.com).';
    }

    if (!formData.password) {
      errors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.role) {
      errors.role = 'Please choose Donor or Receiver.';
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
      setFormError('Please fix the highlighted fields before creating your demo account.');
      return;
    }

    setIsSubmitting(true);

    redirectTimerRef.current = setTimeout(() => {
      const result = registerUser({
        name: formData.name,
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
        `Demo account created for ${result.user.name} (${result.user.role}). Redirecting...`
      );

      redirectTimerRef.current = setTimeout(() => {
        navigate('/browse');
      }, 900);
    }, 400);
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
              <h1>Already Signed In</h1>
              <p>You currently have an active demo session in this browser.</p>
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
              <button type="button" className="btn btn-outline" onClick={logoutUser}>
                Log Out to Create Another Account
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
              <UserPlus size={24} />
            </span>
            <h1>Join FoodLoop</h1>
            <p>Create a Donor or Receiver account to start sharing or claiming surplus food.</p>
          </div>

          <div className="auth-demo-banner">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>MVP Demo Mode (Local Storage):</strong> Accounts are saved locally in your
              browser for testing. Real Firebase Authentication is not connected yet.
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
              <label htmlFor="register-name">Full Name or Organization</label>
              <div className="form-input-wrap">
                <User size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="register-name"
                  type="text"
                  placeholder="e.g., Priya Nair or Hope Foundation"
                  value={formData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className={fieldErrors.name ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'register-name-error' : undefined}
                  autoComplete="name"
                />
              </div>
              {fieldErrors.name && (
                <p id="register-name-error" className="field-error" role="alert">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email Address</label>
              <div className="form-input-wrap">
                <Mail size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="register-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className={fieldErrors.email ? 'is-invalid' : ''}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
                  autoComplete="email"
                />
              </div>
              {fieldErrors.email && (
                <p id="register-email-error" className="field-error" role="alert">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <RoleSelector
              selectedRole={formData.role}
              onChange={(role) => handleFieldChange('role', role)}
              error={fieldErrors.role}
              idPrefix="register-role"
            />

            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <div className="form-input-wrap">
                <Lock size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password (min. 6 characters)"
                  value={formData.password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  className={`has-toggle ${fieldErrors.password ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'register-password-error' : undefined}
                  autoComplete="new-password"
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
              {fieldErrors.password ? (
                <p id="register-password-error" className="field-error" role="alert">
                  {fieldErrors.password}
                </p>
              ) : (
                <p className="field-hint">Use at least 6 characters.</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm-password">Confirm Password</label>
              <div className="form-input-wrap">
                <Lock size={18} className="form-input-icon" aria-hidden="true" />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                  className={`has-toggle ${fieldErrors.confirmPassword ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  aria-describedby={
                    fieldErrors.confirmPassword ? 'register-confirm-error' : undefined
                  }
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p id="register-confirm-error" className="field-error" role="alert">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-submit-btn"
              disabled={isSubmitting || Boolean(successMessage)}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                  <span>Creating Demo Account...</span>
                </>
              ) : (
                <>
                  <UserPlus size={18} aria-hidden="true" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          <p className="auth-footer-switch">
            Already have a FoodLoop account? <Link to="/login">Log in here</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;