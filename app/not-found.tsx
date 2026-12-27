import Link from 'next/link'
import SiteFooter from '@/app/components/SiteFooter'
import SiteHeader from '@/app/components/SiteHeader'

export const metadata = { title: 'Page not found | Gilberto Santos' }

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="band">
          <div className="wrap">
            <h1>Page not found.</h1>
            <p className="lead soft mt-[24px]">The address may have changed, or the link has a mistake in it.</p>
            <Link className="link mt-[12px]" href="/">
              Go to the home page
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
