/**
 * Store listings for the FiestaBoard phone apps. The ONLY place they live.
 *
 * REPLACE_ME: neither app is published yet, so both addresses are
 * placeholders. While a URL still contains "REPLACE_ME", its button shows as
 * "coming soon" and links nowhere. When an app is live, paste its listing's
 * address:
 * - App Store: App Store Connect › App Information › "View on App Store"
 *   (https://apps.apple.com/app/id<number>).
 * - Google Play: https://play.google.com/store/apps/details?id=<applicationId>,
 *   where the Android app's applicationId is com.fiestaboard.android
 *   (app/build.gradle.kts).
 */
export const STORES = {
  appStore: "https://apps.apple.com/app/idREPLACE_ME",
  googlePlay: "https://play.google.com/store/apps/details?id=REPLACE_ME",
} as const;

/** Whether a store address is a real listing rather than a placeholder. */
export function isPublished(url: string): boolean {
  return !url.includes("REPLACE_ME");
}
