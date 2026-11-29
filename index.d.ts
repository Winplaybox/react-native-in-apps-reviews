/**
 * Prompt the user for a Play Store / App Store rating without leaving the app.
 */
export default class InAppReview {
  /** Shows the in-app review dialog. Resolves with `true` when the flow finished. */
  static RequestInAppReview(): Promise<boolean>;
  /** Whether the in-app review flow can run on this device/OS version. */
  static isAvailable(): boolean;
}
