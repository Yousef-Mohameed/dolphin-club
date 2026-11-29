// Opens the floating WhatsApp topic form from anywhere on the site.
export const WA_FORM_EVENT = 'open-wa-form'
export function openWaForm() {
  window.dispatchEvent(new Event(WA_FORM_EVENT))
}
