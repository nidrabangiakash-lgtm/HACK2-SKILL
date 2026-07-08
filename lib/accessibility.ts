// Accessibility features for healthcare app

export interface AccessibilitySettings {
  voiceMode: boolean;
  seniorFriendlyMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
  buttonSize: 'normal' | 'large' | 'extra-large';
  highContrast: boolean;
}

const STORAGE_KEY = 'medimitra_accessibility_settings';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  voiceMode: false,
  seniorFriendlyMode: false,
  fontSize: 'medium',
  buttonSize: 'normal',
  highContrast: false,
};

export const accessibilityUtils = {
  getSettings: (): AccessibilitySettings => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
  },

  saveSettings: (settings: Partial<AccessibilitySettings>): void => {
    const current = accessibilityUtils.getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  // Voice synthesis
  speak: async (text: string): Promise<void> => {
    if (!('speechSynthesis' in window)) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
  },

  stopSpeech: (): void => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  },

  // Font size classes
  getFontSizeClass: (size: AccessibilitySettings['fontSize']): string => {
    switch (size) {
      case 'small':
        return 'text-sm';
      case 'large':
        return 'text-lg';
      case 'medium':
      default:
        return 'text-base';
    }
  },

  // Button size classes
  getButtonSizeClass: (size: AccessibilitySettings['buttonSize']): string => {
    switch (size) {
      case 'large':
        return 'px-6 py-3 text-lg';
      case 'extra-large':
        return 'px-8 py-4 text-xl';
      case 'normal':
      default:
        return 'px-4 py-2 text-base';
    }
  },

  // Enable senior-friendly mode
  enableSeniorMode: (): void => {
    accessibilityUtils.saveSettings({
      seniorFriendlyMode: true,
      fontSize: 'large',
      buttonSize: 'large',
    });
  },

  // Disable senior-friendly mode
  disableSeniorMode: (): void => {
    accessibilityUtils.saveSettings({
      seniorFriendlyMode: false,
      fontSize: 'medium',
      buttonSize: 'normal',
    });
  },

  // Enable voice mode
  enableVoiceMode: (): void => {
    accessibilityUtils.saveSettings({
      voiceMode: true,
    });
  },

  // Disable voice mode
  disableVoiceMode: (): void => {
    accessibilityUtils.saveSettings({
      voiceMode: false,
    });
  },
};
