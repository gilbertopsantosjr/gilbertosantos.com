import Image from 'next/image'

type Props = { image: string; className: string; children: React.ReactNode }

// The picture is always cropped to the hero's height, so on tall screens it is wider than the window.
export default function PageHero({ image, className, children }: Props) {
  return (
    <section className={`hero ${className}`}>
      <Image src={image} alt="" fill priority sizes="(max-aspect-ratio: 9/5) 166vh, 100vw" />
      <div className="wrap">{children}</div>
    </section>
  )
}
