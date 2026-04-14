import { useEffect, useCallback, useState } from 'react';

interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  metaKey?: boolean;
  description: string;
  action: () => void;
  category: string;
}

interface ShortcutGroup {
  [key: string]: KeyboardShortcut;
}

export function useKeyboardShortcuts(shortcuts: ShortcutGroup) {
  const [isEnabled, setIsEnabled] = useState(true);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isEnabled) return;

    // Don't trigger shortcuts when user is typing in input fields
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.contentEditable === 'true') {
      return;
    }

    const shortcutKey = Object.keys(shortcuts).find(key => {
      const shortcut = shortcuts[key];
      return event.key.toLowerCase() === shortcut.key.toLowerCase() &&
             !!event.ctrlKey === !!shortcut.ctrlKey &&
             !!event.altKey === !!shortcut.altKey &&
             !!event.shiftKey === !!shortcut.shiftKey &&
             !!event.metaKey === !!shortcut.metaKey;
    });

    if (shortcutKey) {
      event.preventDefault();
      shortcuts[shortcutKey].action();
    }
  }, [shortcuts, isEnabled]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return {
    isEnabled,
    setIsEnabled,
  };
}

// Predefined shortcuts for the application
export const defaultShortcuts: ShortcutGroup = {
  // Navigation shortcuts
  gotoHome: {
    key: 'h',
    altKey: true,
    description: 'Go to Home',
    action: () => window.location.href = '/',
    category: 'Navigation'
  },

  gotoUpload: {
    key: 'u',
    altKey: true,
    description: 'Go to Upload',
    action: () => window.location.href = '/upload',
    category: 'Navigation'
  },

  gotoPredict: {
    key: 'p',
    altKey: true,
    description: 'Go to Predict',
    action: () => window.location.href = '/predict',
    category: 'Navigation'
  },

  gotoDashboard: {
    key: 'd',
    altKey: true,
    description: 'Go to Dashboard',
    action: () => window.location.href = '/dashboard',
    category: 'Navigation'
  },

  gotoSettings: {
    key: ',',
    ctrlKey: true,
    description: 'Go to Settings',
    action: () => window.location.href = '/settings',
    category: 'Navigation'
  },

  // Feature shortcuts
  openSearch: {
    key: 'k',
    ctrlKey: true,
    description: 'Open Search',
    action: () => {
      // Focus search input if it exists
      const searchInput = document.querySelector('input[placeholder*="search" i], input[placeholder*="find" i]') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
      }
    },
    category: 'Features'
  },

  toggleTheme: {
    key: 't',
    altKey: true,
    description: 'Toggle Theme',
    action: () => {
      const themeToggle = document.querySelector('[data-theme-toggle]') as HTMLElement;
      if (themeToggle) {
        themeToggle.click();
      }
    },
    category: 'Features'
  },

  openFeedback: {
    key: 'f',
    altKey: true,
    description: 'Open Feedback',
    action: () => {
      // Trigger feedback dialog if it exists
      const feedbackButton = document.querySelector('[data-feedback-trigger]') as HTMLElement;
      if (feedbackButton) {
        feedbackButton.click();
      }
    },
    category: 'Features'
  },

  // Accessibility shortcuts
  focusFirst: {
    key: '1',
    altKey: true,
    description: 'Focus First Element',
    action: () => {
      const firstFocusable = document.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') as HTMLElement;
      if (firstFocusable) {
        firstFocusable.focus();
      }
    },
    category: 'Accessibility'
  },

  focusMain: {
    key: '2',
    altKey: true,
    description: 'Focus Main Content',
    action: () => {
      const mainContent = document.querySelector('main, [role="main"]') as HTMLElement;
      if (mainContent) {
        mainContent.focus();
      }
    },
    category: 'Accessibility'
  }

  // Development shortcuts (only in development)
};

// Utility functions for keyboard shortcuts
export const shortcutUtils = {
  // Format shortcut for display
  formatShortcut: (shortcut: KeyboardShortcut): string => {
    const parts: string[] = [];

    if (shortcut.ctrlKey) parts.push('Ctrl');
    if (shortcut.altKey) parts.push('Alt');
    if (shortcut.shiftKey) parts.push('Shift');
    if (shortcut.metaKey) parts.push('Cmd');

    parts.push(shortcut.key.toUpperCase());

    return parts.join(' + ');
  },

  // Get shortcuts by category
  getShortcutsByCategory: (shortcuts: ShortcutGroup): Record<string, KeyboardShortcut[]> => {
    const categories: Record<string, KeyboardShortcut[]> = {};

    Object.values(shortcuts).forEach(shortcut => {
      if (!categories[shortcut.category]) {
        categories[shortcut.category] = [];
      }
      categories[shortcut.category].push(shortcut);
    });

    return categories;
  },

  // Check if shortcut conflicts with browser/OS shortcuts
  hasConflicts: (shortcut: KeyboardShortcut): boolean => {
    const { key, ctrlKey, altKey, shiftKey, metaKey } = shortcut;

    // Common browser shortcuts to avoid
    const browserShortcuts: Array<{key: string; ctrlKey?: boolean; altKey?: boolean; shiftKey?: boolean; metaKey?: boolean}> = [
      { key: 'r', ctrlKey: true }, // Refresh
      { key: 't', ctrlKey: true }, // New tab
      { key: 'w', ctrlKey: true }, // Close tab
      { key: 'n', ctrlKey: true }, // New window
      { key: 'f', ctrlKey: true }, // Find
      { key: 's', ctrlKey: true }, // Save
      { key: 'p', ctrlKey: true }, // Print
      { key: 'a', ctrlKey: true }, // Select all
      { key: 'c', ctrlKey: true }, // Copy
      { key: 'v', ctrlKey: true }, // Paste
      { key: 'x', ctrlKey: true }, // Cut
      { key: 'z', ctrlKey: true }, // Undo
      { key: 'y', ctrlKey: true }, // Redo
    ];

    return browserShortcuts.some(conflict =>
      conflict.key.toLowerCase() === key.toLowerCase() &&
      !!conflict.ctrlKey === !!ctrlKey &&
      !!conflict.altKey === !!altKey &&
      !!conflict.shiftKey === !!shiftKey &&
      !!conflict.metaKey === !!metaKey
    );
  },

  // Validate shortcut format
  isValidShortcut: (shortcut: Partial<KeyboardShortcut>): boolean => {
    return !!(
      shortcut.key &&
      shortcut.description &&
      shortcut.action &&
      shortcut.category &&
      typeof shortcut.action === 'function'
    );
  }
};


