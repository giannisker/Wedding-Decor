import { useRef, useState, type KeyboardEvent } from 'react'
import type { AlbumPhoto } from '../albums'
import { photoUrl } from '../photoUrl'
import { Photo } from './Photo'

export function Gallery({ photos, full }: { photos: AlbumPhoto[]; full?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length)
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <div className={full ? 'gallery full' : 'gallery'}>
        {photos.map((photo, i) => (
          <button
            key={photo.name}
            type="button"
            className={photo.size}
            aria-label={`Μεγέθυνση: ${photo.alt}`}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}
          >
            <Photo name={photo.name} alt="" sizes={photo.size ? '(max-width: 700px) 100vw, 50vw' : undefined} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Φωτογραφίες"
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <img src={photoUrl(photos[index].name)} alt={photos[index].alt} loading="lazy" />
        <div className="lightbox-bar">
          <button type="button" onClick={() => step(-1)}>Προηγούμενη</button>
          <span>{index + 1} / {photos.length}</span>
          <button type="button" onClick={() => step(1)}>Επόμενη</button>
          <button type="button" onClick={() => dialog.current?.close()}>Κλείσιμο</button>
        </div>
      </dialog>
    </>
  )
}
