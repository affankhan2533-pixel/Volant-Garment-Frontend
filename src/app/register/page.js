'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore.js';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { toast } from '../../hooks/useToast.js';
import { fadeInUp } from '../../animations/variants.js';

export default function RegisterPage() {
  const router = useRouter();
  const { register, loading } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await register({ name: form.name, email: form.email, password: form.password });
    if (result.success) {
      toast('Account created successfully', 'success');
      router.push('/');
    } else {
      toast(result.message, 'error');
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-16">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <Link href="/"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--fg)', textDecoration: 'none', display: 'block', marginBottom: '2.5rem' }}
          >
            Volant Garment
          </Link>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 600, marginBottom: '0.5rem' }}>
            Create Account
          </h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>Join the inner circle</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-7">
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            error={errors.name}
            placeholder="Your full name"
            autoComplete="name"
          />
          <Input
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            error={errors.email}
            placeholder="your@email.com"
            autoComplete="email"
          />
          <div className="relative">
            <Input
              label="Password"
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              error={errors.password}
              placeholder="Min. 6 characters"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-0 bottom-3 bg-transparent border-none cursor-pointer"
              style={{ color: 'var(--fg-subtle)' }}
            >
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <Input
            label="Confirm Password"
            type="password"
            value={form.confirm}
            onChange={(e) => setForm((p) => ({ ...p, confirm: e.target.value }))}
            error={errors.confirm}
            placeholder="Repeat password"
            autoComplete="new-password"
          />

          <Button type="submit" variant="black" size="lg" loading={loading} className="w-full mt-2">
            Create Account
          </Button>
        </form>

        <p className="text-center mt-8" style={{ fontSize: '0.875rem', color: 'var(--fg-muted)' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#C8A96B', textDecoration: 'none' }}>
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
