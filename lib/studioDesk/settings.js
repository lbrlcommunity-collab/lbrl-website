// These are Wix dashboard destinations, not credentials. Wix checks the user's session.
export const studioSiteId = 'af26e4a4-c99f-4742-b3ef-b704e211ac57'
const wixDashboard = 'https://manage.wix.com/dashboard/' + studioSiteId
export const deskLinks = {
  contacts: wixDashboard + '/contacts',
  inbox: wixDashboard + '/inbox',
  records: wixDashboard + '/wix-cms/data/healthDeclaration022',
}

export function isDeskPreview() {
  if (process.env.VERCEL_ENV === 'production') return false
  if (process.env.VERCEL || process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_GIT_COMMIT_REF === 'preview/dani-studio-desk'
  }
  return process.env.NODE_ENV === 'development' || process.env.LBRL_DESK_LOCAL_QA === '1'
}
