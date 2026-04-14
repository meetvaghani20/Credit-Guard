import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Hand,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  ZoomIn,
  Smartphone,
  MousePointer
} from "lucide-react";
import { useGestures, gestureUtils, gesturePresets } from "@/hooks/useGestures";
import { useToast } from "@/hooks/use-toast";

interface GestureDemoProps {
  compact?: boolean;
}

export default function GestureDemo({ compact = false }: GestureDemoProps) {
  const [gestureLog, setGestureLog] = useState<string[]>([]);
  const [currentPosition, setCurrentPosition] = useState({ x: 0, y: 0 });
  const [swipeCount, setSwipeCount] = useState({ left: 0, right: 0, up: 0, down: 0 });
  const { toast } = useToast();

  const addToLog = (message: string) => {
    setGestureLog(prev => [message, ...prev.slice(0, 9)]); // Keep last 10 entries
  };

  const gestureHandlers = {
    onSwipeLeft: (velocity: number) => {
      setSwipeCount(prev => ({ ...prev, left: prev.left + 1 }));
      addToLog(`Swipe Left (velocity: ${velocity.toFixed(2)})`);
      toast({
        title: "Swipe Left Detected",
        description: `Velocity: ${velocity.toFixed(2)}`,
      });
    },
    onSwipeRight: (velocity: number) => {
      setSwipeCount(prev => ({ ...prev, right: prev.right + 1 }));
      addToLog(`Swipe Right (velocity: ${velocity.toFixed(2)})`);
      toast({
        title: "Swipe Right Detected",
        description: `Velocity: ${velocity.toFixed(2)}`,
      });
    },
    onSwipeUp: (velocity: number) => {
      setSwipeCount(prev => ({ ...prev, up: prev.up + 1 }));
      addToLog(`Swipe Up (velocity: ${velocity.toFixed(2)})`);
      toast({
        title: "Swipe Up Detected",
        description: `Velocity: ${velocity.toFixed(2)}`,
      });
    },
    onSwipeDown: (velocity: number) => {
      setSwipeCount(prev => ({ ...prev, down: prev.down + 1 }));
      addToLog(`Swipe Down (velocity: ${velocity.toFixed(2)})`);
      toast({
        title: "Swipe Down Detected",
        description: `Velocity: ${velocity.toFixed(2)}`,
      });
    },
    onDrag: (deltaX: number, deltaY: number) => {
      setCurrentPosition({ x: deltaX, y: deltaY });
    },
    onDragStart: (x: number, y: number) => {
      addToLog(`Drag started at (${x.toFixed(0)}, ${y.toFixed(0)})`);
    },
    onDragEnd: (velocity: number, direction: string) => {
      addToLog(`Drag ended - Direction: ${direction}, Velocity: ${velocity.toFixed(2)}`);
    },
  };

  const { elementRef, gestureState } = useGestures(gesturePresets.swipeNavigation, gestureHandlers);

  const resetDemo = () => {
    setGestureLog([]);
    setCurrentPosition({ x: 0, y: 0 });
    setSwipeCount({ left: 0, right: 0, up: 0, down: 0 });
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Hand className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          Gesture support: {gestureUtils.supportsTouch() ? 'Touch' : 'Mouse'}
        </span>
        <Badge variant="outline" className="text-xs">
          {gestureLog.length} gestures
        </Badge>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Gesture Support Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Hand className="w-5 h-5 text-purple-500" />
            Gesture Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant={gestureUtils.supportsTouch() ? "default" : "secondary"}>
                {gestureUtils.supportsTouch() ? "Touch Enabled" : "Mouse Only"}
              </Badge>
              <div className="flex items-center gap-2">
                {gestureUtils.supportsTouch() ? (
                  <Smartphone className="w-4 h-4 text-green-500" />
                ) : (
                  <MousePointer className="w-4 h-4 text-blue-500" />
                )}
                <span className="text-sm text-muted-foreground">
                  {gestureUtils.supportsTouch() ? "Touch gestures available" : "Mouse gestures available"}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gesture Demo Area */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Gesture Demo Area</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            ref={elementRef as React.RefObject<HTMLDivElement>}
            className="w-full h-48 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg border-2 border-dashed border-muted-foreground/50 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            style={{
              touchAction: 'none',
              userSelect: 'none',
            }}
          >
            <div className="text-center">
              <Hand className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-1">
                {gestureUtils.supportsTouch() ? "Touch and swipe here" : "Click and drag here"}
              </p>
              <p className="text-xs text-muted-foreground">
                Try swiping in different directions
              </p>
            </div>
          </div>

          {/* Current Gesture State */}
          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
            <div className="text-sm font-medium mb-2">Current State:</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>Dragging: <Badge variant={gestureState.isDragging ? "default" : "secondary"}>{gestureState.isDragging ? "Yes" : "No"}</Badge></div>
              <div>Direction: <Badge variant="outline">{gestureState.direction || "None"}</Badge></div>
              <div>Delta X: {gestureState.deltaX.toFixed(0)}px</div>
              <div>Delta Y: {gestureState.deltaY.toFixed(0)}px</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gesture Statistics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Gesture Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <ArrowLeft className="w-6 h-6 text-red-500 mx-auto mb-1" />
              <div className="text-2xl font-bold">{swipeCount.left}</div>
              <div className="text-xs text-muted-foreground">Left Swipes</div>
            </div>
            <div className="text-center">
              <ArrowRight className="w-6 h-6 text-green-500 mx-auto mb-1" />
              <div className="text-2xl font-bold">{swipeCount.right}</div>
              <div className="text-xs text-muted-foreground">Right Swipes</div>
            </div>
            <div className="text-center">
              <ArrowUp className="w-6 h-6 text-blue-500 mx-auto mb-1" />
              <div className="text-2xl font-bold">{swipeCount.up}</div>
              <div className="text-xs text-muted-foreground">Up Swipes</div>
            </div>
            <div className="text-center">
              <ArrowDown className="w-6 h-6 text-purple-500 mx-auto mb-1" />
              <div className="text-2xl font-bold">{swipeCount.down}</div>
              <div className="text-xs text-muted-foreground">Down Swipes</div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button onClick={resetDemo} variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Stats
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Gesture Log */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Gesture Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {gestureLog.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No gestures detected yet. Try interacting with the demo area above.
              </p>
            ) : (
              gestureLog.map((log, index) => (
                <div key={index} className="text-sm p-2 bg-muted/50 rounded">
                  {log}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Supported Gestures */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Supported Gestures</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Touch Gestures:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Swipe left/right for navigation</li>
                <li>• Swipe up/down for scrolling</li>
                <li>• Drag for interactive elements</li>
                <li>• Pinch to zoom (future)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Mouse Gestures:</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Click and drag for interaction</li>
                <li>• Mouse wheel for zooming</li>
                <li>• Right-click context menus</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}