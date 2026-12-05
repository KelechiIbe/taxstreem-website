// Where the website's forms are sent. Staff read them in the TaxStreem admin.
export const API = process.env.NEXT_PUBLIC_API_URL ?? 'https://internal-core-api.taxstreem.com/api/v1'

// TaxStreem's API, which takes the forms now that the old TaxStreem backend is being switched off (phase 3 of the one-admin
// plan, 2026-12-05). Until NEXT_PUBLIC_TAXSTREEM_API_URL is set, each form goes to its old route as before, so the site can
// be deployed before the API is ready. Both answer in the same shape.
const TAXSTREEM_API = (process.env.NEXT_PUBLIC_TAXSTREEM_API_URL || '').replace(/\/+$/, '')
/** The forms go to TaxStreem's API, which takes a contact's phone number and role as fields of their own. */
export const ON_TAXSTREEM_API = !!TAXSTREEM_API
export const FORMS = {
  newsletter: TAXSTREEM_API ? `${TAXSTREEM_API}/v1/site/newsletter` : `${API}/newsletter/subscribe`,
  contact: TAXSTREEM_API ? `${TAXSTREEM_API}/v1/site/contact` : `${API}/contact/submit`,
}
// The preview is a showpiece: its forms confirm on screen and send nothing.
export const SENDS = process.env.NEXT_PUBLIC_FLAT !== '1'
