import Image from 'next/image'
import type { Picture } from '@/types'

interface Props {
  picture: Picture
  sizes: string
  className?: string
  priority?: boolean
  /** Subtle scroll parallax */
  drift?: boolean
  /** Wipe in when scrolled to */
  clip?: boolean
  zoom?: boolean
}

export default function Photo({ picture, sizes, className = '', priority, drift, clip, zoom }: Props) {
  const image = <Image src={picture.src} alt={picture.alt} fill sizes={sizes} priority={priority} quality={82} />
  return (
    <div className={`frame ${zoom ? 'zoom' : ''} ${className}`} data-clip={clip || undefined}>
      {drift ? <div className="drift" data-drift>{image}</div> : image}
    </div>
  )
}
