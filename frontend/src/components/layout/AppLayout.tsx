import React, { Suspense, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { getRouteTransition } from '../../lib/animations';

const RouteOutletFallback: React.FC = () => (
  <div className="min-h-[70vh] flex items-center justify-center">
    <div className="animate-pulse flex flex-col items-center">
      <div className="w-11 h-11 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium text-sm">
        Loading workspace...
      </p>
    </div>
  </div>
);

/** Clears residual CSS transforms at rest so child position:sticky elements stick cleanly to the viewport */
const clearIdentityTransform: NonNullable<
  React.ComponentProps<typeof motion.div>['transformTemplate']
> = (latest, generated) => {
  const isZero = (v: unknown) =>
    v === undefined || v === 0 || v === '0px' || v === '0deg' || v === '0%';
  const isOne = (v: unknown) => v === undefined || v === 1;
  if (
    isZero(latest.x) &&
    isZero(latest.y) &&
    isZero(latest.z) &&
    isOne(latest.scale) &&
    isZero(latest.rotateX) &&
    isZero(latest.rotateY)
  ) {
    return 'none';
  }
  return generated;
};

/** Captures the route subtree at mount time so exiting routes stay frozen during exit animation */
const FrozenOutlet: React.FC<{ outlet: React.ReactNode }> = ({ outlet }) => {
  const [frozen] = useState(outlet);
  return <>{frozen}</>;
};

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const { user } = useAuth();
  const shouldReduceMotion = useReducedMotion();

  const isPublicStandalonePage =
    !user ||
    location.pathname === '/' ||
    location.pathname === '/login' ||
    location.pathname === '/signup' ||
    location.pathname === '/forgot-password' ||
    location.pathname === '/verify-otp' ||
    location.pathname === '/reset-password' ||
    location.pathname === '/maintenance' ||
    location.pathname === '/privacy' ||
    location.pathname === '/terms';

  const routeVariants = getRouteTransition(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-surface-light dark:bg-surface-dark transition-colors duration-200">
      <Navbar />

      <div className="flex-1 flex w-full">
        {!isPublicStandalonePage && <Sidebar />}

        <main
          className={`flex-1 w-full overflow-x-clip ${!isPublicStandalonePage ? 'pb-20 md:pb-0' : ''
            }`}
        >
          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => {
              if (typeof window !== 'undefined' && !window.location.hash) {
                window.scrollTo({ top: 0, behavior: 'auto' });
              }
            }}
          >
            <motion.div
              key={location.pathname}
              variants={shouldReduceMotion ? undefined : routeVariants}
              initial={shouldReduceMotion ? false : 'initial'}
              animate="enter"
              exit={shouldReduceMotion ? undefined : 'exit'}
              transformTemplate={clearIdentityTransform}
              style={{ transformOrigin: '50% 24%' }}
              className="w-full"
            >
              <Suspense fallback={<RouteOutletFallback />}>
                <FrozenOutlet outlet={outlet} />
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
