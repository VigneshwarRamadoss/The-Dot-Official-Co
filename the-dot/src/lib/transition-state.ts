/*
 * Tracks in-session client navigation state so moving between pages
 * and home sections skips the initial full-screen Preloader.
 */

let skipPreloaderInApp = false;

export function markSkipPreloader() {
  skipPreloaderInApp = true;
}

export function isPreloaderSkipped(): boolean {
  return skipPreloaderInApp;
}
