import { useAtomSet } from "@effect/atom-react";
import { flushSync } from "react-dom";
import { HiMoon, HiSun } from "react-icons/hi2";

import { Button } from "@/core/components/ui/button";
import type { AppliedColorMode } from "@/features/color-mode/color-mode";
import { colorModeAtom } from "@/features/color-mode/color-mode.atoms";
import { useTranslation } from "@/features/i18n/use-translation";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The palette on `<html>`, written by `ColorModeSync` and the inline script. */
const appliedColorMode = (): AppliedColorMode =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const nextColorMode = (): AppliedColorMode =>
  appliedColorMode() === "dark" ? "light" : "dark";

/**
 * Two-state theme switch. The first paint has no picked mode, so both icons
 * ship and the `dark` class on `<html>` picks one — that keeps the markup
 * identical on server and client instead of forcing a mount guard.
 *
 * Move the incoming snapshot over the previous one. The palette change
 * is immediate for reduced motion and browsers without snapshots.
 *
 * React's `<ViewTransition>` component only fires for navigations, Suspense
 * reveals and `useDeferredValue`, while the color mode is a class on `<html>`
 * written by `ColorModeSync`. So the browser API is driven directly and the
 * write is flushed, otherwise the browser snapshots the DOM before the class
 * has moved.
 * @see https://developer.mozilla.org/docs/Web/API/View_Transition_API
 */
export interface ThemeToggleProps {
  readonly className?: string;
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { t } = useTranslation();
  const setColorMode = useAtomSet(colorModeAtom);

  const sweep = async (mode: AppliedColorMode) => {
    const transition = document.startViewTransition(() => {
      flushSync(() => setColorMode(mode));
    });

    try {
      await transition.ready;
    } catch {
      // A skipped transition rejects `ready`. The theme has already changed, so
      // there is nothing left to animate.
      return;
    }

    document.documentElement.animate(
      {
        transform: ["translateX(-100%)", "translateX(0)"],
      },
      {
        duration: 180,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const toggleColorMode = () => {
    const mode = nextColorMode();

    // No support, or a user who asked for stillness: the
    // theme still changes, it just changes at once.
    if (!document.startViewTransition || prefersReducedMotion()) {
      setColorMode(mode);
      return;
    }

    void sweep(mode);
  };

  return (
    <Button
      intent="outline"
      size="sq-md"
      aria-label={t("toggleTheme")}
      className={className}
      onPress={toggleColorMode}
    >
      <HiSun aria-hidden="true" data-slot="icon" className="dark:hidden" />
      <HiMoon
        aria-hidden="true"
        data-slot="icon"
        className="hidden dark:block"
      />
    </Button>
  );
};
