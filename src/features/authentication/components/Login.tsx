import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Phone } from 'lucide-react';
import '../styles/Login.scss';
import { loginUser } from '../services/authentication';
import type { LoginPayload } from '../types/authentication.types';
import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { RouteConstants } from '../../../routes/utils/routeConstants';

function validate(values: any) {
  const errors = {} as any;
  const mobileNumber = values.mobileNumber.trim();

  if (!mobileNumber) {
    errors.mobileNumber = 'Enter your phone number or email address.';
  } else {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mobileNumber);
    const isPhone = /^(?:\+91[-\s]?)?[6-9]\d{9}$/.test(mobileNumber.replace(/[\s-]/g, ''));
    if (!isEmail && !isPhone) {
      errors.mobileNumber = 'Enter a valid 10-digit phone number or email address.';
    }
  }

  if (!values.password) errors.password = 'Password is required.';
  return errors;
}

function Login() {
  const [values, setValues] = useState({ mobileNumber: '', password: '' });
  const [errors, setErrors] = useState({} as any);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const auth = useAuth();

  const update = (key: any, value: any) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current: any) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    if (isLoading) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    handleLogin?.({
      mobileNumber: values.mobileNumber.trim(),
      password: values.password,
    });
  };

  const handleLogin = async (values: LoginPayload) => {
    try {
      
      setIsLoading(true);
      setError("");
      const response = await loginUser(values);
      setIsLoading(false);
      auth.login({
        isLoggedIn: true,
        user: response
      });
      navigate(RouteConstants.DASHBOARD);
    
    } catch (error: any) {
    
      setError(error.message)
      console.error(error);
    
    } finally {
    
      setIsLoading(false);
    
    }
  };

  const checkboxHandler = (e: any) => {
    if(e.target.checked){
      setValues(() => ({ mobileNumber:"7780117749", password: "Nani@1234" }));
    }else{
      setValues(() => ({ mobileNumber:"", password: "" }))
    }
  }

  return (
    <main className="cl-page">
      <section className="cl-shell" aria-label="Centring Workers Union login">
        <header className="cl-header">
          <div className="cl-brand-name">Login</div>
        </header>

        <form className="cl-card" noValidate>
          <div className="cl-card-heading">
            <h1>Welcome back</h1>
            <div style={{display:'flex', justifyContent:"space-between"}}>
              <p>Login to your account</p>
              <input type='checkbox' onChange={checkboxHandler}/>
            </div>
          </div>

          <div className={`cl-field${errors.mobileNumber ? ' has-error' : ''}`}>
            <label className="cl-label" htmlFor="cl-identifier">Phone number or email</label>
            <div className="cl-input-wrap">
              <span className="cl-input-icon" aria-hidden="true"><Phone size={18} /></span>
              <input
                id="cl-identifier"
                className="cl-input"
                type="text"
                inputMode="text"
                autoComplete="username"
                value={values.mobileNumber}
                onChange={(event) => update('mobileNumber', event.target.value)}
                placeholder="Enter phone number or email"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'cl-identifier-error' : undefined}
              />
            </div>
            {errors.mobileNumber && <small className="cl-error" id="cl-identifier-error" role="alert">{errors.mobileNumber}</small>}
          </div>

          <div className={`cl-field${errors.password ? ' has-error' : ''}`}>
            <label className="cl-label" htmlFor="cl-password">Password</label>
            <div className="cl-input-wrap">
              <span className="cl-input-icon" aria-hidden="true"><LockKeyhole size={18} /></span>
              <input
                id="cl-password"
                className="cl-input cl-password-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={values.password}
                onChange={(event) => update('password', event.target.value)}
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'cl-password-error' : undefined}
              />
              <button
                className="cl-password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <small className="cl-error" id="cl-password-error" role="alert">{errors.password}</small>}
          </div>

          <div className="cl-forgot-row">
              <button className="cl-text-button" type="button" onClick={() => {}}>
                Forgot password?
              </button>
          </div>

          <button className="cl-submit" type="submit" disabled={isLoading} onClick={handleSubmit}>
            {isLoading ? 'Logging in…' : 'Login'}
            {!isLoading && <ArrowRight size={18} />}
          </button>

          <div className='cl-error'>
            {error}
          </div>
        </form>

          <p className="cl-register">Don't have an account?{' '}
            <button className="cl-text-button" type="button" onClick={() => navigate("/registration")}>Create account</button>
          </p>
      </section>
    </main>
  );
}

export { Login }