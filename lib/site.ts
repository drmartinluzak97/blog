// The blog lives on its own subdomain; everything else stays on the main site.
export const MAIN_SITE_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://martinluzak.sk"

export const mainSite = (path = "/") => `${MAIN_SITE_URL}${path === "/" ? "" : path}`
