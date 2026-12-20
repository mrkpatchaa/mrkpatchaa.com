export const HOME_OG_IMAGE_URL = 'https://mrkpatchaa.com/mrk.png'
export const BLOG_TITLE = "Médédé Raymond KPATCHAA, a learner's blog"
export const BLOG_DESCRIPTION = "Médédé Raymond KPATCHAA, a learner's blog"
export const SOCIAL = {
  disqus: 'mrkpatchaa',
  twitter: 'mrkpatchaa',
  github: 'mrkpatchaa',
  linkedin: 'mrkpatchaa',
}
export const REPO = 'mrkpatchaa.com'
export const REPO_OWNER = 'mrkpatchaa'
export const GH_TOKEN = process.env.GH_TOKEN
// The build (CI included) sets no NEXT_PUBLIC_SITE_URL, so default to the live
// origin. Without it every canonical URL rendered as "undefined/<path>".
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mrkpatchaa.com'
