// Send an event to Google Analytics. Does nothing when Analytics is off.
// Never pass a name, email, phone number or message: Google does not allow it.
export function trackEvent(event, params) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}
