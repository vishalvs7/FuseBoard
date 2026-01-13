'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, User, AlertCircle, Check } from 'lucide-react';
import { signInWithGoogle } from '@/lib/services/auth.service';
import { userService } from '@/lib/services';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const validatePassword = (password: string) => {
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain at least one number';
    return '';
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!agreedToTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);

    try {
      const { user, profile, company } = await userService.register(
        email,
        password,
        name
      );
      
      console.log('✅ Registration successful!');
      console.log('User:', user.uid);
      console.log('Profile ID:', profile.id);
      console.log('Company ID:', company.id);
      
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Sign up error:', err);
      
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please sign in instead.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(err.message || 'Failed to create account. Please try again.');
      }
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setLoading(true);

    try {
      await signInWithGoogle();
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Google sign up error:', err);
      setError(err.message || 'Failed to sign up with Google.');
      setLoading(false);
    }
  };

  const passwordStrength = password.length > 0 ? Math.min(password.length * 5, 100) : 0;

  return (
    <div className="glass-effect p-8 rounded-2xl border border-primary-light">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 heading-font">Create Account</h1>
        <p className="text-gray-400 body-font">
          Start your 14-day free trial. No credit card required.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center space-x-3">
          <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
          <p className="text-red-400 text-sm body-font">{error}</p>
        </div>
      )}

      <form onSubmit={handleSignUp} className="space-y-6">
        <Input
          label="Full Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          required
          leftIcon={<User className="h-5 w-5" />}
          disabled={loading}
        />

        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          required
          leftIcon={<Mail className="h-5 w-5" />}
          disabled={loading}
        />

        <div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            leftIcon={<Lock className="h-5 w-5" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            }
            disabled={loading}
          />
          
          {password.length > 0 && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1 body-font">
                <span>Password strength</span>
                <span>{passwordStrength}%</span>
              </div>
              <div className="h-1 bg-primary-light rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    passwordStrength < 50 ? 'bg-red-500' :
                    passwordStrength < 75 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${passwordStrength}%` }}
                />
              </div>
              <ul className="mt-2 text-xs text-gray-500 space-y-1 body-font">
                <li className={`flex items-center ${password.length >= 8 ? 'text-green-400' : ''}`}>
                  <Check className={`h-3 w-3 mr-1 ${password.length >= 8 ? 'opacity-100' : 'opacity-0'}`} />
                  At least 8 characters
                </li>
                <li className={`flex items-center ${/[A-Z]/.test(password) ? 'text-green-400' : ''}`}>
                  <Check className={`h-3 w-3 mr-1 ${/[A-Z]/.test(password) ? 'opacity-100' : 'opacity-0'}`} />
                  One uppercase letter
                </li>
                <li className={`flex items-center ${/[0-9]/.test(password) ? 'text-green-400' : ''}`}>
                  <Check className={`h-3 w-3 mr-1 ${/[0-9]/.test(password) ? 'opacity-100' : 'opacity-0'}`} />
                  One number
                </li>
              </ul>
            </div>
          )}
        </div>

        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••"
          required
          leftIcon={<Lock className="h-5 w-5" />}
          disabled={loading}
        />

        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="terms"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-primary-light bg-primary text-accent focus:ring-accent focus:ring-offset-primary"
            disabled={loading}
          />
          <label htmlFor="terms" className="text-sm text-gray-400 body-font">
            I agree to the{' '}
            <Link href="/marketing/terms" className="text-accent hover:text-accent-light">
              Terms of Service
            </Link>
            {' '}and{' '}
            <Link href="/marketing/privacy" className="text-accent hover:text-accent-light">
              Privacy Policy
            </Link>
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={loading || !agreedToTerms}
        >
          {loading ? (
            <>
              <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Creating Account...
            </>
          ) : (
            'Create Free Account'
          )}
        </Button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-primary-light"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-primary text-gray-500 body-font">
            Or sign up with
          </span>
        </div>
      </div>

      <Button
        variant="outline"
        size="lg"
        onClick={handleGoogleSignUp}
        className="w-full mb-6"
        disabled={loading}
      >
        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {loading ? 'Signing up...' : 'Sign up with Google'}
      </Button>

      <div className="text-center text-gray-500 text-sm body-font">
        Already have an account?{' '}
        <Link
          href="/auth/login"
          className="text-accent hover:text-accent-light font-medium transition-colors"
        >
          Sign in instead
        </Link>
      </div>
    </div>
  );
}