// Facts about the business. A null value is not published: on the legal pages
// it is marked as still to be filled in.
export const site = {
  phone: "+36 30 549 4075",
  email: "sandorhazak@gmail.com",
  company: {
    name: null as string | null,
    seat: null as string | null,
    taxNumber: null as string | null,
    registrationNumber: null as string | null,
  },
}

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  return "http://localhost:3000"
}
