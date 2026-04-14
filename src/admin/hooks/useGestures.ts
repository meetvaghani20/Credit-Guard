import { useEffect, useRef, useCallback, useState } from 'react';

interface GestureState {
  isDragging: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  deltaX: number;
  deltaY: number;
  velocity: number;
  direction: 'left' | 'right' | 'up' | 'down' | null;
}

interface GestureConfig {
  threshold?: number;
  velocityThreshold?: number;
  enableSwipe?: boolean;
  enablePinch?: boolean;
  enableRotate?: boolean;
}

interface GestureHandlers {
  onSwipeLeft?: (velocity: number) => void;
  onSwipeRight?: (velocity: number) => void;
  onSwipeUp?: (velocity: number) => void;
  onSwipeDown?: (velocity: number) => void;
  onPinch?: (scale: number, center: { x: number; y: number }) => void;
  onRotate?: (angle: number, center: { x: number; y: number }) => void;
  onDrag?: (deltaX: number, deltaY: number) => void;
  onDragStart?: (x: number, y: number) => void;
  onDragEnd?: (velocity: number, direction: string) => void;
}

export function useGestures(
  config: GestureConfig = {},
  handlers: GestureHandlers = {}
) {
  const elementRef = useRef<HTMLElement>(null);
  const [gestureState, setGestureState] = useState<GestureState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    deltaX: 0,
    deltaY: 0,
    velocity: 0,
    direction: null,
  });

  const {
    threshold = 50,
    velocityThreshold = 0.3,
    enableSwipe = true,
    enablePinch = false,
    enableRotate = false,
  } = config;

  // Touch event handlers
  const handleTouchStart = useCallback((event: TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;

    setGestureState(prev => ({
      ...prev,
      isDragging: true,
      startX: touch.clientX,
      startY: touch.clientY,
      currentX: touch.clientX,
      currentY: touch.clientY,
      deltaX: 0,
      deltaY: 0,
      velocity: 0,
      direction: null,
    }));

    handlers.onDragStart?.(touch.clientX, touch.clientY);
  }, [handlers]);

  const handleTouchMove = useCallback((event: TouchEvent) => {
    if (!gestureState.isDragging) return;

    event.preventDefault();
    const touch = event.touches[0];
    if (!touch) return;

    const deltaX = touch.clientX - gestureState.startX;
    const deltaY = touch.clientY - gestureState.startY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Determine direction
    let direction: 'left' | 'right' | 'up' | 'down' | null = null;
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      direction = deltaX > 0 ? 'right' : 'left';
    } else {
      direction = deltaY > 0 ? 'down' : 'up';
    }

    setGestureState(prev => ({
      ...prev,
      currentX: touch.clientX,
      currentY: touch.clientY,
      deltaX,
      deltaY,
      direction,
    }));

    handlers.onDrag?.(deltaX, deltaY);
  }, [gestureState.isDragging, gestureState.startX, gestureState.startY, handlers]);

  const handleTouchEnd = useCallback((event: TouchEvent) => {
    if (!gestureState.isDragging) return;

    const deltaX = gestureState.deltaX;
    const deltaY = gestureState.deltaY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const velocity = distance / (Date.now() - Date.now()); // Simplified velocity calculation

    // Handle swipe gestures
    if (enableSwipe && distance > threshold) {
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > 0 && velocity > velocityThreshold) {
          handlers.onSwipeRight?.(velocity);
        } else if (deltaX < 0 && velocity > velocityThreshold) {
          handlers.onSwipeLeft?.(velocity);
        }
      } else {
        if (deltaY > 0 && velocity > velocityThreshold) {
          handlers.onSwipeDown?.(velocity);
        } else if (deltaY < 0 && velocity > velocityThreshold) {
          handlers.onSwipeUp?.(velocity);
        }
      }
    }

    handlers.onDragEnd?.(velocity, gestureState.direction || '');

    setGestureState(prev => ({
      ...prev,
      isDragging: false,
      velocity,
    }));
  }, [gestureState, threshold, velocityThreshold, enableSwipe, handlers]);

  // Mouse event handlers (for desktop testing)
  const handleMouseDown = useCallback((event: MouseEvent) => {
    setGestureState(prev => ({
      ...prev,
      isDragging: true,
      startX: event.clientX,
      startY: event.clientY,
      currentX: event.clientX,
      currentY: event.clientY,
      deltaX: 0,
      deltaY: 0,
      velocity: 0,
      direction: null,
    }));

    handlers.onDragStart?.(event.clientX, event.clientY);
  }, [handlers]);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!gestureState.isDragging) return;

    const deltaX = event.clientX - gestureState.startX;
    const deltaY = event.clientY - gestureState.startY;

    let direction: 'left' | 'right' | 'up' | 'down' | null = null;
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      direction = deltaX > 0 ? 'right' : 'left';
    } else {
      direction = deltaY > 0 ? 'down' : 'up';
    }

    setGestureState(prev => ({
      ...prev,
      currentX: event.clientX,
      currentY: event.clientY,
      deltaX,
      deltaY,
      direction,
    }));

    handlers.onDrag?.(deltaX, deltaY);
  }, [gestureState.isDragging, gestureState.startX, gestureState.startY, handlers]);

  const handleMouseUp = useCallback((event: MouseEvent) => {
    if (!gestureState.isDragging) return;

    const deltaX = gestureState.deltaX;
    const deltaY = gestureState.deltaY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const velocity = distance / 100; // Simplified velocity calculation

    if (enableSwipe && distance > threshold) {
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > 0 && velocity > velocityThreshold) {
          handlers.onSwipeRight?.(velocity);
        } else if (deltaX < 0 && velocity > velocityThreshold) {
          handlers.onSwipeLeft?.(velocity);
        }
      } else {
        if (deltaY > 0 && velocity > velocityThreshold) {
          handlers.onSwipeDown?.(velocity);
        } else if (deltaY < 0 && velocity > velocityThreshold) {
          handlers.onSwipeUp?.(velocity);
        }
      }
    }

    handlers.onDragEnd?.(velocity, gestureState.direction || '');

    setGestureState(prev => ({
      ...prev,
      isDragging: false,
      velocity,
    }));
  }, [gestureState, threshold, velocityThreshold, enableSwipe, handlers]);

  // Attach event listeners
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Touch events
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchmove', handleTouchMove, { passive: false });
    element.addEventListener('touchend', handleTouchEnd, { passive: false });

    // Mouse events (for desktop testing)
    element.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);

      element.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd, handleMouseDown, handleMouseMove, handleMouseUp]);

  return {
    elementRef,
    gestureState,
  };
}

// Predefined gesture configurations
export const gesturePresets = {
  // Swipe navigation (like mobile browsers)
  swipeNavigation: {
    threshold: 50,
    velocityThreshold: 0.3,
    enableSwipe: true,
  },

  // Image gallery swipe
  imageGallery: {
    threshold: 30,
    velocityThreshold: 0.2,
    enableSwipe: true,
  },

  // Card swiping (like Tinder)
  cardSwipe: {
    threshold: 100,
    velocityThreshold: 0.5,
    enableSwipe: true,
  },

  // Pull to refresh
  pullToRefresh: {
    threshold: 80,
    velocityThreshold: 0.1,
    enableSwipe: false, // Custom implementation needed
  },

  // Pinch to zoom
  pinchZoom: {
    enablePinch: true,
    enableRotate: false,
  },

  // Drawing canvas
  drawing: {
    threshold: 0, // Immediate response
    enableSwipe: false,
  },
};

// Utility functions for gestures
export const gestureUtils = {
  // Calculate angle between two points
  calculateAngle: (x1: number, y1: number, x2: number, y2: number): number => {
    return Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
  },

  // Calculate distance between two points
  calculateDistance: (x1: number, y1: number, x2: number, y2: number): number => {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  },

  // Calculate center point between two touches
  calculateCenter: (touches: TouchList): { x: number; y: number } => {
    if (touches.length === 1) {
      return { x: touches[0].clientX, y: touches[0].clientY };
    }

    const x = (touches[0].clientX + touches[1].clientX) / 2;
    const y = (touches[0].clientY + touches[1].clientY) / 2;

    return { x, y };
  },

  // Check if device supports touch
  supportsTouch: (): boolean => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  // Get gesture direction from delta values
  getDirection: (deltaX: number, deltaY: number): 'left' | 'right' | 'up' | 'down' => {
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      return deltaX > 0 ? 'right' : 'left';
    }
    return deltaY > 0 ? 'down' : 'up';
  },
};


