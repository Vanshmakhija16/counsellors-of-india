import ClassicTemplate8 from '@/components/booking/templates/ClassicTemplate8'
import { getCurrentTenant } from '@/lib/tenants/server'
import { demoProfiles, demoBookedTimes } from '../demoData'

export const metadata = { title: 'The Common Room — Template Preview' }

type SearchParams = Promise<{ embed?: string; pc?: string }>

export default async function PreviewClassic8({ searchParams }: { searchParams: SearchParams }) {
  const { pc } = await searchParams
  const tenant = await getCurrentTenant()

  let profileContent = {}
  if (pc) { try { profileContent = JSON.parse(decodeURIComponent(pc)) } catch { /* ignore */ } }
  const profile = {
    ...demoProfiles.classic8,
    ...(tenant.id === 'us' ? { currencySymbol: '$', isDemo: true } : {}),
    profile_content: profileContent,
  }

  return (
    <>
      <style>{`body { margin: 0; padding: 0; }`}</style>
      <script dangerouslySetInnerHTML={{ __html: `
        window.addEventListener('message', function(e) {
          if (e.data && e.data.type === 'PROFILE_CONTENT_UPDATE') {
            var base = window.location.href.split('?')[0];
            var params = new URLSearchParams(window.location.search);
            params.set('pc', encodeURIComponent(JSON.stringify(e.data.profileContent)));
            window.location.href = base + '?' + params.toString();
          }
        });
      `}} />
      <ClassicTemplate8 therapist={profile} bookedTimes={demoBookedTimes} hiddenSections={[]} />
    </>
  )
}
