'use client';

import React from "react"

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { authUtils } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface PatientAuthScreenProps {
  onAuthSuccess: () => void;
  onSwitchToDoctor: () => void;
}

export default function PatientAuthScreen({
  onAuthSuccess,
  onSwitchToDoctor,
}: PatientAuthScreenProps) {
  const { t, language, setLanguage } = useLanguage();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Login state
  const [loginMobile, setLoginMobile] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register state
  const [regName, setRegName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = authUtils.loginPatient(loginMobile, loginPassword);
      if (result) {
        onAuthSuccess();
      } else {
        setError(t('invalidCredentials'));
      }
    } catch (err) {
      setError(t('errorOccurred'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!regName || regName.length < 2) {
      setError(t('nameMinLength'));
      return;
    }
    if (!regMobile || regMobile.length !== 10) {
      setError(t('invalidMobile'));
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError(t('passwordMismatch'));
      return;
    }

    setLoading(true);
    try {
      const result = authUtils.registerPatient(regName, regMobile, regPassword);
      if (result) {
        // Auto-login after registration
        const loginResult = authUtils.loginPatient(regMobile, regPassword);
        if (loginResult) {
          onAuthSuccess();
        }
      } else {
        setError(t('userExists'));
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

          {/* Auth Card */}
          <Card className="border border-border p-6">
            <Tabs value={tab} onValueChange={(v) => setTab(v as 'login' | 'register')}>
              <TabsList className="grid w-full grid-cols-2 bg-muted">
                <TabsTrigger value="login" className="data-[state=active]:bg-primary">
                  {t('login')}
                </TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-primary">
                  {t('register')}
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4 mt-6">
                {error && (
                  <div className="p-3 bg-destructive/10 border border-destructive/30 rounded text-destructive text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('enterMobile')}
                    </label>
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      value={loginMobile}
                      onChange={(e) => setLoginMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('password')}
                    </label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading || !loginMobile || !loginPassword}
                    className="w-full bg-primary hover:bg-secondary text-primary-foreground"
                  >
                    {loading ? 'Logging in...' : t('login')}
                  </Button>
                </form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="space-y-4 mt-6">
                {error && (
                  <div className="p-3 bg-destructive/10 border border-destructive/30 rounded text-destructive text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('enterName')}
                    </label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('enterMobile')}
                    </label>
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      value={regMobile}
                      onChange={(e) => setRegMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('password')}
                    </label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('confirmPassword')}
                    </label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      disabled={loading}
                      className="bg-input border-border text-foreground placeholder-muted-foreground"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading || !regName || !regMobile || !regPassword || !regConfirmPassword}
                    className="w-full bg-primary hover:bg-secondary text-primary-foreground"
                  >
                    {loading ? 'Registering...' : t('register')}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Switch to Doctor */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-3">
                Are you a healthcare worker?
              </p>
              <Button
                type="button"
                onClick={onSwitchToDoctor}
                variant="outline"
                className="w-full border-border text-foreground hover:bg-muted bg-transparent"
              >
                {t('doctorLogin')}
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
