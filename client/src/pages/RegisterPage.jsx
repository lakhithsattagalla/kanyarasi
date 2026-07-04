import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = ({ auth }) => {
  const navigate = useNavigate();
  const { setUser, setToken } = auth;
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', location: '' });
  const [step, setStep] = useState('register'); // 'register' or 'verify'
  const [emailToVerify, setEmailToVerify] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [googleClientId, setGoogleClientId] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Fetch Google Client ID
  useEffect(() => {
    const fetchClientId = async () => {
      try {
        const res = await axios.get('/api/auth/google/client-id');
        if (res.data.googleClientId) {
          setGoogleClientId(res.data.googleClientId);
        }
      } catch (err) {
        console.error('Failed to load Google Client ID', err);
      }
    };
    fetchClientId();
  }, []);

  // Cooldown timer for OTP resend
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleGoogleCallback = async (response) => {
    try {
      setError('');
      setInfoMessage('');
      const res = await axios.post('/api/auth/google', { idToken: response.credential });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setToken(res.data.token);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Google authentication failed');
    }
  };

  useEffect(() => {
    if (googleClientId && step === 'register') {
      const initGoogle = () => {
        if (window.google) {
          window.google.accounts.id.initialize({
            client_id: googleClientId,
            callback: handleGoogleCallback,
          });
          window.google.accounts.id.renderButton(
            document.getElementById('googleSignInDiv'),
            { theme: 'outline', size: 'large', width: 320, text: 'signup_with' }
          );
        } else {
          setTimeout(initGoogle, 300);
        }
      };
      initGoogle();
    }
  }, [googleClientId, step]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    try {
      const res = await axios.post('/api/auth/register', form);
      if (!res.data.isVerified) {
        setEmailToVerify(res.data.email);
        setStep('verify');
        setInfoMessage('A 6-digit verification code has been sent to your email.');
      } else {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setToken(res.data.token);
        setUser(res.data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    if (verificationCode.trim().length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }
    try {
      const res = await axios.post('/api/auth/verify-email', {
        email: emailToVerify,
        code: verificationCode.trim(),
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setToken(res.data.token);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setError('');
    setInfoMessage('');
    try {
      await axios.post('/api/auth/resend-code', { email: emailToVerify });
      setInfoMessage('Verification code resent successfully!');
      setResendCooldown(60); // 60 seconds cooldown
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend code');
    }
  };

  if (step === 'verify') {
    return (
      <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center">
        <div className="flex-1 space-y-4">
          <div className="inline-flex rounded-2xl bg-brand-50 p-3 text-brand-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l8-4A2 2 0 0113 4.404V19m0 0H3m10 0h8m-8-2h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">Verify Your Email</h1>
          <p className="text-slate-600">
            We have sent a 6-digit verification code to <span className="font-semibold text-slate-900">{emailToVerify}</span>. Please enter it below to complete your registration.
          </p>
        </div>
        <div className="flex-1 rounded-[28px] border border-slate-200 bg-slate-50 p-6">
          <form onSubmit={handleVerify} className="space-y-4">
            {error && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 font-medium">{error}</div>}
            {infoMessage && <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 font-medium">{infoMessage}</div>}
            
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider">Verification Code</label>
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-center text-xl font-bold tracking-widest focus:border-brand-500 focus:outline-none"
                placeholder="000000"
                maxLength={6}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ''))}
              />
            </div>
            
            <button className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600">
              Verify and Login
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <button
              onClick={handleResend}
              disabled={resendCooldown > 0}
              className={`font-semibold ${resendCooldown > 0 ? 'text-slate-400 cursor-not-allowed' : 'text-brand-600 hover:text-brand-700'}`}
            >
              {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend Verification Code'}
            </button>
            <button
              onClick={() => {
                setStep('register');
                setError('');
                setInfoMessage('');
              }}
              className="text-slate-500 hover:text-slate-700 font-medium"
            >
              Back to registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center">
      <div className="flex-1 space-y-4">
        <h1 className="text-3xl font-semibold text-slate-900">Create your health profile</h1>
        <p className="text-slate-600 font-medium">Join the AI Rural Healthcare Guardian community and start using intelligent health support.</p>
        <div className="pt-2 text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">
            Sign In
          </Link>
        </div>
      </div>
      <div className="flex-1 rounded-[28px] border border-slate-200 bg-slate-50 p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 font-medium">{error}</div>}
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none" placeholder="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none" placeholder="Password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <button className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600">Create account</button>
        </form>

        {googleClientId && (
          <div className="mt-6 space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <span className="relative bg-slate-50 px-3 text-xs font-semibold text-slate-400 uppercase">Or signup with</span>
            </div>
            <div className="flex justify-center">
              <div id="googleSignInDiv" className="w-full flex justify-center"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
