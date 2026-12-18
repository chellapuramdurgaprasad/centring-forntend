import { useEffect, useMemo, useState } from 'react';
import { Select, Spin } from 'antd';
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Eye,
  EyeOff,
  MapPin,
  UserRound,
} from 'lucide-react';
import '../styles/Registration.scss';
import { useNavigate } from 'react-router';
import { registerUser } from '../services/authentication';
import type { RegisterPayload } from '../types/authentication.types';

const STEPS = [
  { label: 'Business Details', icon: BriefcaseBusiness },
  { label: 'Personal Details', icon: UserRound },
  { label: 'Location Details', icon: MapPin },
];

const UNION_OPTIONS = [
  { value: 'Telangana Centring Workers Union', label: 'Telangana Centring Workers Union' },
];

const STATE_OPTIONS = [
  { value: 'Telangana', label: 'Telangana' },
];

const DISTRICT_OPTIONS = {
  Telangana: [
    'Adilabad', 'Bhadradri Kothagudem', 'Hanumakonda', 'Hyderabad', 'Jagtial',
    'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy',
    'Karimnagar', 'Khammam', 'Komaram Bheem Asifabad', 'Mahabubabad',
    'Mahabubnagar', 'Mancherial', 'Medak', 'Medchal–Malkajgiri', 'Mulugu',
    'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal', 'Nizamabad',
    'Peddapalli', 'Rajanna Sircilla', 'Rangareddy', 'Sangareddy',
    'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri Bhuvanagiri',
  ].map((district) => ({ value: district, label: district })),
} as any;

const INITIAL_VALUES = {
  organizationName: '',
  unionName: 'Telangana Centring Workers Union',
  firstName: '',
  lastName: '',
  mobileNumber: '',
  email: '',
  password: '',
  stateCode: 'Telangana',
  districtCode: '',
  address: '',
};

function validateStep(step: any, values: any) {
  const errors = {} as any;
  const required = (key: any, label: any) => {
    if (!String(values[key] || '').trim()) errors[key] = `${label} is required.`;
  };

  if (step === 0) {
    required('organizationName', 'Business name');
    required('unionName', 'Union');
  }

  if (step === 1) {
    required('firstName', 'First name');
    required('lastName', 'Last name');
    required('mobileNumber', 'Mobile number');
    required('password', 'Password');

    if (values.mobileNumber && !/^[6-9]\d{9}$/.test(values.mobileNumber)) {
      errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (values.password && !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(values.password)) {
      errors.password = 'Use 8+ characters with a letter, number and symbol.';
    }
  }

  if (step === 2) {
    required('stateCode', 'State');
    required('districtCode', 'District');
    required('address', 'Address');
  }
  return errors;
}

function Field({ label, required, error, children, hint }: any) {
  return (
    <div className={`cw-field${error ? ' has-error' : ''}`}>
      <label className="cw-label">
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && <small className="cw-hint">{hint}</small>}
      {error && <small className="cw-error" role="alert">{error}</small>}
    </div>
  );
}

export function Registration() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({} as any);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState("");
  const [pending, setPending] = useState(false);

  const navigate = useNavigate();

  const districts = useMemo(
    () => DISTRICT_OPTIONS[values.stateCode] || [],
    [values.stateCode],
  );

  const update = (key: any, value: any) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current: any) => ({ ...current, [key]: undefined }));
  };

  const next = () => {
    const nextErrors = validateStep(step, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setStep((current) => Math.min(current + 1, 2));
  };

  const back = () => {
    setErrors({});
    setStep((current) => Math.max(current - 1, 0));
  };

  const submit = (event: any) => {
    event.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    const finalErrors = validateStep(2, values);
    setErrors(finalErrors);
    if (Object.keys(finalErrors).length) return;
    handleRegister(values as any);
  };

  const handleRegister = async (values: RegisterPayload) => {
    try {
      setFormErrors("");
      setPending(true)
      const response = await registerUser(values);
      setSubmitted(true);
    } catch (error: any) {
      setFormErrors(error.message);
      setPending(false)
    }
  };

  useEffect(() => {
    setFormErrors("");
  }, [step, values])

  if (submitted) {
    return (
      <main className="cw-page">
        <section className="cw-card cw-success" aria-live="polite">
          <div className="cw-success-icon"><Check size={28} /></div>
          <h1>Details submitted</h1>
          <p>Your registration details are ready for verification.</p>
          <div>
            <button className="cw-button cw-button-primary cw-login" type="button"
              onClick={() => navigate("/login")}>
                Login <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="cw-page">
      <section className="cw-shell" aria-label="Centring Workers Union registration">
        <header className="cw-header">
          <div className="cw-brand-name">Registration</div>
        </header>

        <nav className="cw-stepper" aria-label="Registration progress">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            const complete = index < step;
            const active = index === step;
            return (
              <div className={`cw-step${active ? ' is-active' : ''}${complete ? ' is-complete' : ''}`} key={item.label}>
                <div className="cw-step-top">
                  <span className="cw-step-number">
                    {complete ? <Check size={17} /> : index + 1}
                  </span>
                </div>
                <span className="cw-step-label">{item.label}</span>
                {index < STEPS.length - 1 && <span className="cw-step-line" aria-hidden="true" />}
                <span className="cw-step-mobile-icon"><Icon size={14} /></span>
              </div>
            );
          })}
        </nav>

        <form className="cw-card" noValidate >
          <div className="cw-card-heading">
            <div className="cw-heading-icon">
              {step === 0 ? <BriefcaseBusiness size={25} /> : step === 1 ? <UserRound size={25} /> : <MapPin size={25} />}
            </div>
            <div>
              <h1>{STEPS[step].label}</h1>
              <p>{step === 0 ? 'Enter your business information.' : step === 1 ? 'Enter your contact details.' : 'Enter your location details.'}</p>
            </div>
            <span className="cw-step-count">{step + 1} of 3</span>
          </div>

          {step === 0 && (
            <div className="cw-fields">
              <Field label="Business name" required error={errors.organizationName}>
                <input
                  className="cw-input"
                  value={values.organizationName}
                  onChange={(event) => update('organizationName', event.target.value)}
                  placeholder="e.g. Sai Centring Works"
                  autoComplete="organization"
                />
              </Field>
              <Field label="Union name" required error={errors.unionName}>
                <Select
                  className="cw-select"
                  value={values.unionName || undefined}
                  onChange={(value) => update('unionName', value)}
                  options={UNION_OPTIONS}
                  placeholder="Select your union"
                  showSearch
                  optionFilterProp="label"
                  size="large"
                />
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="cw-fields cw-fields-two">
              <Field label="First name" required error={errors.firstName}>
                <input className="cw-input" value={values.firstName} onChange={(event) => update('firstName', event.target.value)} placeholder="e.g. Praveen" autoComplete="given-name" />
              </Field>
              <Field label="Last name" required error={errors.lastName}>
                <input className="cw-input" value={values.lastName} onChange={(event) => update('lastName', event.target.value)} placeholder="e.g. Kumar" autoComplete="family-name" />
              </Field>
              <Field label="Mobile number" required error={errors.mobileNumber}>
                <div className="cw-mobile-input">
                  <span>+91</span>
                  <input
                    className="cw-input"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={values.mobileNumber}
                    onChange={(event) => update('mobileNumber', event.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    autoComplete="tel-national"
                  />
                </div>
              </Field>
              <Field label="Email address" error={errors.email}>
                <input className="cw-input" type="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="name@example.com" autoComplete="email" />
              </Field>
              <Field label="Password" required error={errors.password} hint="At least 8 characters, including a letter, number and symbol.">
                <div className="cw-password-wrap">
                  <input className="cw-input" type={showPassword ? 'text' : 'password'} value={values.password} onChange={(event) => update('password', event.target.value)} placeholder="Create a password" autoComplete="new-password" />
                  <button className="cw-password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="cw-fields cw-fields-two">
              <Field label="State" required error={errors.stateCode}>
                <Select
                  className="cw-select"
                  value={values.stateCode || undefined}
                  onChange={(value) => { update('stateCode', value); update('districtCode', ''); }}
                  options={STATE_OPTIONS}
                  placeholder="Select state"
                  showSearch
                  optionFilterProp="label"
                  size="large"
                />
              </Field>
              <Field label="District" required error={errors.districtCode}>
                <Select
                  className="cw-select"
                  value={values.districtCode || undefined}
                  onChange={(value) => update('districtCode', value)}
                  options={districts}
                  placeholder="Select district"
                  showSearch
                  optionFilterProp="label"
                  size="large"
                  disabled={!values.stateCode}
                />
              </Field>
              <div className="cw-full-width">
                <Field label="Full address" required error={errors.address}>
                  <textarea className="cw-input cw-textarea" rows={3} value={values.address} onChange={(event) => update('address', event.target.value)} placeholder="House number, street, area, city" autoComplete="street-address" />
                </Field>
              </div>
            </div>
          )}

          <div className="cw-actions">
            {step > 0 ? (
              <button className="cw-button cw-button-secondary" type="button" onClick={back}>
                <ArrowLeft size={18} /> Back
              </button>
            ) : <span />}
            {step < 2 ? (
              <button className="cw-button cw-button-primary" type="button" onClick={next}>
                Continue <ArrowRight size={18} />
              </button>
            ) : (
              <button className="cw-button cw-button-primary" type="button" onClick={submit} disabled={pending}>
                Create account {pending ? <Spin style={{color: "white"}}/> :<ArrowRight size={18} />}
              </button>
            )}
          </div>

          <div className='cw-form-errors'>{formErrors}</div>
        </form>

        <div className="cw-help">Need help? <a href="mailto:support@example.com">Contact support</a></div>
      </section>
    </main>
  );
}
