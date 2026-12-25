interface PhotoProps {
  name: string
  alt: string
  /** The CSS "sizes" value: how wide the photo is shown. */
  sizes?: string
  eager?: boolean
}

export function Photo({ name, alt, sizes = '(max-width: 700px) 50vw, 33vw', eager }: PhotoProps) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp 640w, /images/${name}.webp 1080w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  )
}
