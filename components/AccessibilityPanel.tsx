'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/language-context';
import { accessibilityUtils } from '@/lib/accessibility';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { Settings, Volume2, VolumeX, Users, X } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccessibilityPanel({ isOpen, onClose }: AccessibilityPanelProps) {
  const { t } = useLanguage();
  const [voiceMode, setVoiceMode] = useState(false);
  const [seniorMode, setSeniorMode] = useState(false);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [buttonSize, setButtonSize] = useState<'normal' | 'large' | 'extra-large'>('normal');

  useEffect(() => {
    const settings = accessibilityUtils.getSettings();
    setVoiceMode(settings.voiceMode);
    setSeniorMode(settings.seniorFriendlyMode);
    setFontSize(settings.fontSize);
    setButtonSize(settings.buttonSize);
  }, []);

  const handleVoiceModeToggle = (enabled: boolean) => {
    setVoiceMode(enabled);
    if (enabled) {
      accessibilityUtils.enableVoiceMode();
      accessibilityUtils.speak('Voice mode enabled. Text will be read aloud.');
    } else {
      accessibilityUtils.disableVoiceMode();
      accessibilityUtils.stopSpeech();
    }
  };

  const handleSeniorModeToggle = (enabled: boolean) => {
    setSeniorMode(enabled);
    if (enabled) {
      accessibilityUtils.enableSeniorMode();
      setFontSize('large');
      setButtonSize('large');
      accessibilityUtils.speak('Senior friendly mode enabled. Text and buttons are larger.');
    } else {
      accessibilityUtils.disableSeniorMode();
      setFontSize('medium');
      setButtonSize('normal');
      accessibilityUtils.stopSpeech();
    }
  };

  const handleFontSizeChange = (size: 'small' | 'medium' | 'large') => {
    setFontSize(size);
    accessibilityUtils.saveSettings({ fontSize: size });
    if (voiceMode) {
      accessibilityUtils.speak(`Font size changed to ${size}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="border border-border bg-card w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Accessibility</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Voice Mode */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {voiceMode ? (
                  <Volume2 className="w-5 h-5 text-primary" />
                ) : (
                  <VolumeX className="w-5 h-5 text-muted-foreground" />
                )}
                <label className="text-sm font-medium text-foreground cursor-pointer">
                  {t('voiceMode')}
                </label>
              </div>
              <Toggle
                pressed={voiceMode}
                onPressedChange={handleVoiceModeToggle}
                className="bg-muted data-[state=on]:bg-primary"
              />
            </div>
            <p className="text-xs text-muted-foreground pl-7">
              Content will be read aloud automatically
            </p>
          </div>

          {/* Senior Friendly Mode */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <label className="text-sm font-medium text-foreground cursor-pointer">
                  {t('seniorFriendlyMode')}
                </label>
              </div>
              <Toggle
                pressed={seniorMode}
                onPressedChange={handleSeniorModeToggle}
                className="bg-muted data-[state=on]:bg-primary"
              />
            </div>
            <p className="text-xs text-muted-foreground pl-7">
              Larger text and buttons for easy reading
            </p>
          </div>

          {/* Font Size */}
          <div className="space-y-3 pt-4 border-t border-border">
            <label className="text-sm font-medium text-foreground">Font Size</label>
            <div className="flex gap-2">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontSizeChange(size)}
                  className={`flex-1 py-2 rounded text-sm transition-colors capitalize ${
                    fontSize === size
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Button Size */}
          <div className="space-y-3 pt-4 border-t border-border">
            <label className="text-sm font-medium text-foreground">Button Size</label>
            <div className="flex gap-2">
              {(['normal', 'large', 'extra-large'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setButtonSize(size);
                    accessibilityUtils.saveSettings({ buttonSize: size });
                  }}
                  className={`flex-1 py-2 rounded text-xs transition-colors capitalize ${
                    buttonSize === size
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {size === 'extra-large' ? 'XL' : size === 'large' ? 'L' : 'N'}
                </button>
              ))}
            </div>
          </div>

          {/* Test Voice Button */}
          {voiceMode && (
            <Button
              onClick={() => accessibilityUtils.speak('This is a voice test. Voice mode is working correctly.')}
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted mt-4"
            >
              Test Voice
            </Button>
          )}

          {/* Close Button */}
          <Button
            onClick={onClose}
            className="w-full bg-primary hover:bg-secondary text-primary-foreground mt-4"
          >
            Done
          </Button>
        </div>
      </Card>
    </div>
  );
}
