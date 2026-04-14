// Animation utilities and pre-built animations
export const animations = {
  // Fade animations
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 300 }
  },

  fadeOut: {
    from: { opacity: 1 },
    to: { opacity: 0 },
    config: { duration: 300 }
  },

  // Slide animations
  slideInLeft: {
    from: { transform: 'translateX(-100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    config: { duration: 400, easing: 'easeOut' }
  },

  slideInRight: {
    from: { transform: 'translateX(100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    config: { duration: 400, easing: 'easeOut' }
  },

  slideInUp: {
    from: { transform: 'translateY(100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    config: { duration: 400, easing: 'easeOut' }
  },

  slideInDown: {
    from: { transform: 'translateY(-100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    config: { duration: 400, easing: 'easeOut' }
  },

  // Scale animations
  scaleIn: {
    from: { transform: 'scale(0.8)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    config: { duration: 300, easing: 'easeOut' }
  },

  scaleOut: {
    from: { transform: 'scale(1)', opacity: 1 },
    to: { transform: 'scale(0.8)', opacity: 0 },
    config: { duration: 300, easing: 'easeIn' }
  },

  // Bounce animations
  bounceIn: {
    from: { transform: 'scale(0.3)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    config: {
      duration: 600,
      easing: [0.68, -0.55, 0.265, 1.55] // bounce easing
    }
  },

  // Rotate animations
  rotateIn: {
    from: { transform: 'rotate(-180deg)', opacity: 0 },
    to: { transform: 'rotate(0deg)', opacity: 1 },
    config: { duration: 500, easing: 'easeOut' }
  },

  // Stagger animations for lists
  staggerContainer: {
    config: {
      staggerChildren: 100,
      delayChildren: 50
    }
  },

  staggerItem: {
    from: { opacity: 0, y: 20 },
    to: { opacity: 1, y: 0 },
    config: { duration: 300 }
  },

  // Page transition animations
  pageEnter: {
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { duration: 400, easing: 'easeOut' }
  },

  pageExit: {
    from: { opacity: 1, transform: 'translateY(0)' },
    to: { opacity: 0, transform: 'translateY(-20px)' },
    config: { duration: 300, easing: 'easeIn' }
  },

  // Loading animations
  pulse: {
    from: { opacity: 1 },
    to: { opacity: 0.5 },
    config: {
      duration: 1000,
      repeat: Infinity,
      repeatType: 'reverse' as const
    }
  },

  spin: {
    from: { transform: 'rotate(0deg)' },
    to: { transform: 'rotate(360deg)' },
    config: {
      duration: 1000,
      repeat: Infinity,
      ease: 'linear'
    }
  },

  // Hover animations
  hoverLift: {
    scale: 1.05,
    y: -5,
    config: { duration: 200 }
  },

  hoverGlow: {
    boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
    config: { duration: 200 }
  },

  // Button animations
  buttonPress: {
    scale: 0.95,
    config: { duration: 100 }
  },

  buttonHover: {
    scale: 1.02,
    config: { duration: 200 }
  },

  // Card animations
  cardFlip: {
    from: { transform: 'rotateY(0deg)' },
    to: { transform: 'rotateY(180deg)' },
    config: { duration: 600 }
  },

  // Notification animations
  notificationSlideIn: {
    from: { transform: 'translateX(100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    config: { duration: 300, easing: 'easeOut' }
  },

  notificationSlideOut: {
    from: { transform: 'translateX(0)', opacity: 1 },
    to: { transform: 'translateX(100%)', opacity: 0 },
    config: { duration: 300, easing: 'easeIn' }
  },

  // Modal animations
  modalEnter: {
    from: {
      opacity: 0,
      transform: 'scale(0.9) translateY(-20px)'
    },
    to: {
      opacity: 1,
      transform: 'scale(1) translateY(0)'
    },
    config: { duration: 300, easing: 'easeOut' }
  },

  modalExit: {
    from: {
      opacity: 1,
      transform: 'scale(1) translateY(0)'
    },
    to: {
      opacity: 0,
      transform: 'scale(0.9) translateY(-20px)'
    },
    config: { duration: 200, easing: 'easeIn' }
  },

  // Micro-interactions
  microBounce: {
    scale: [1, 1.1, 1],
    config: { duration: 300 }
  },

  microShake: {
    x: [0, -5, 5, -5, 5, 0],
    config: { duration: 500 }
  },

  microPulse: {
    scale: [1, 1.05, 1],
    config: { duration: 400 }
  }
};

// Animation presets for common UI patterns
export const animationPresets = {
  // Page transitions
  pageTransition: {
    initial: animations.pageEnter.from,
    animate: animations.pageEnter.to,
    exit: animations.pageExit.to,
    transition: animations.pageEnter.config
  },

  // List items with stagger
  listItem: {
    initial: animations.staggerItem.from,
    animate: animations.staggerItem.to,
    transition: animations.staggerItem.config
  },

  // Modal dialogs
  modal: {
    initial: animations.modalEnter.from,
    animate: animations.modalEnter.to,
    exit: animations.modalExit.to,
    transition: animations.modalEnter.config
  },

  // Cards
  card: {
    initial: animations.fadeIn.from,
    animate: animations.fadeIn.to,
    whileHover: animations.hoverLift,
    transition: animations.fadeIn.config
  },

  // Buttons
  button: {
    whileHover: animations.buttonHover,
    whileTap: animations.buttonPress,
    transition: { duration: 0.2 }
  },

  // Notifications
  notification: {
    initial: animations.notificationSlideIn.from,
    animate: animations.notificationSlideIn.to,
    exit: animations.notificationSlideOut.to,
    transition: animations.notificationSlideIn.config
  }
};

// Utility functions for animations
export const animationUtils = {
  // Create custom easing curves
  createEasing: (points: number[]): string => {
    return `cubic-bezier(${points.join(', ')})`;
  },

  // Generate random animation delays for stagger effects
  randomDelay: (min: number = 0, max: number = 1000): number => {
    return Math.random() * (max - min) + min;
  },

  // Create spring animation config
  createSpring: (stiffness: number = 100, damping: number = 10) => ({
    type: 'spring' as const,
    stiffness,
    damping
  }),

  // Create tween animation config
  createTween: (duration: number = 300, ease: string = 'easeOut') => ({
    type: 'tween' as const,
    duration,
    ease
  }),

  // Check if animations are reduced (accessibility)
  prefersReducedMotion: (): boolean => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Apply reduced motion settings
  getReducedMotionConfig: (originalConfig: Record<string, unknown>) => {
    if (animationUtils.prefersReducedMotion()) {
      return {
        ...originalConfig,
        duration: Math.min(originalConfig.duration || 300, 100),
        ease: 'linear'
      };
    }
    return originalConfig;
  }
};

// CSS-in-JS animation classes (for non-Framer Motion usage)
export const animationClasses = {
  fadeIn: `
    animation: fadeIn 0.3s ease-out forwards;
  `,
  slideInLeft: `
    animation: slideInLeft 0.4s ease-out forwards;
  `,
  bounceIn: `
    animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
  `,
  pulse: `
    animation: pulse 2s infinite;
  `,
  spin: `
    animation: spin 1s linear infinite;
  `
};

// Keyframe definitions for CSS animations
export const keyframes = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideInLeft {
    from {
      transform: translateX(-100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes bounceIn {
    0% {
      transform: scale(0.3);
      opacity: 0;
    }
    50% {
      transform: scale(1.05);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;


