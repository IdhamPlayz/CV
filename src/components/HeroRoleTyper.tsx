import React, { useEffect, useState } from 'react';

interface HeroRoleTyperProps {
  roles: string[];
}

export const HeroRoleTyper: React.FC<HeroRoleTyperProps> = ({ roles }) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setDisplayed(roles[0] ?? '');
      return;
    }

    const currentFull = roles[roleIdx] ?? '';
    let timeoutId: number;

    if (!isDeleting && displayed === currentFull) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    } else {
      const nextLen = isDeleting ? displayed.length - 1 : displayed.length + 1;
      const delay = isDeleting ? 28 : 48;
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentFull.slice(0, nextLen));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, roleIdx, roles]);

  return (
    <div className="mt-3 min-h-[28px] flex items-center font-mono text-base sm:text-lg font-medium text-[#38BDF8] dark:text-[#22D3EE]">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] bg-[#10B981] animate-pulse"
      />
    </div>
  );
};
