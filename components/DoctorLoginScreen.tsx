'use client';

import React from "react"

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { authUtils } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

interface DoctorLoginScreenProps {
  onLoginSuccess: () => void;
  onSwitchToPatient: () => void;
}

export default function DoctorLoginScreen({
  onLoginSuccess,
  onSwitchToPatient,
}: DoctorLoginScreenProps) {
  const { t, language, setLanguage } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = authUtils.loginDoctor(username, password);
      if (result) {
        onLoginSuccess();
      } else {
        setError(t('invalidCredentials'));
      }
    } catch (err) {
      setError(t('errorOccurred'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Language Switcher */}
      <div className="absolute top-4 right-4 flex gap-2">
        {['en', 'hi', 'te'].map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang as 'en' | 'hi' | 'te')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              language === lang
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-card'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">{t('appName')}</h1>
            <p className="text-muted-foreground">{t('tagline')}</p>
          </div>

          {/* Login Card */}
          <Card className="border border-border p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {t('doctorLogin')}
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/30 rounded text-destructive text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Username Field */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t('username')}
                </label>
                <Input
                  type="email"
                  placeholder="akash@gmail.com"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  className="bg-input border-border text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t('password')}
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="bg-input border-border text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Demo Credentials Note */}
              <div className="p-3 bg-muted/50 rounded border border-border text-xs text-muted-foreground">
                <p className="font-semibold mb-1">Demo Credentials:</p>
                <p>Email: akash@gmail.com</p>
                <p>Password: 123456789</p>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full bg-primary hover:bg-secondary text-primary-foreground"
              >
                {loading ? t('loading') || 'Loading...' : t('login')}
              </Button>
            </form>

            {/* Switch to Patient */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-3">
                Not a doctor?
              </p>
              <Button
                type="button"
                onClick={onSwitchToPatient}
                variant="outline"
                className="w-full border-border text-foreground hover:bg-muted bg-transparent"
              >
                {t('patientLogin')}
              </Button>
            </div>
          </Card>

          {/* Privacy Badge */}
          <div className="mt-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
            <div className="w-4 h-4 rounded-full bg-chart-3"></div>
            {t('privacyBadge')}
          </div>
        </div>
      </div>
    </div>
  );
}
