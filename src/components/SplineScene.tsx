import type { Application, SplineEvent } from "@splinetool/runtime";
import { Component, type ErrorInfo, lazy, type ReactNode, Suspense, useState } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully degrade to fallback if WebGL or Spline scene fails to load
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface SplineSceneProps {
  scene: string;
  className?: string;
  fallback?: ReactNode;
  onLoad?: (app: Application) => void;
  onSplineMouseDown?: (e: SplineEvent) => void;
  onSplineMouseHover?: (e: SplineEvent) => void;
}

export function SplineScene({
  scene,
  className = "h-full w-full",
  fallback = null,
  onLoad,
  onSplineMouseDown,
  onSplineMouseHover,
}: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false);

  const handleLoad = (app: Application) => {
    setLoaded(true);
    onLoad?.(app);
  };

  return (
    <SplineErrorBoundary fallback={fallback}>
      <div className="relative h-full w-full">
        {!loaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="size-9 animate-spin rounded-full border-2 border-[#38BDF8]/25 border-t-[#38BDF8]" />
          </div>
        )}
        <Suspense fallback={fallback}>
          <Spline
            scene={scene}
            onLoad={handleLoad}
            onSplineMouseDown={onSplineMouseDown}
            onSplineMouseHover={onSplineMouseHover}
            className={className}
            style={{
              width: "100%",
              height: "100%",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </Suspense>
      </div>
    </SplineErrorBoundary>
  );
}
