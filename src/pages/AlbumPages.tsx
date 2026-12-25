import { Link, useParams } from 'react-router-dom'
import type { AlbumCategory } from '../albums'
import { Gallery } from '../components/Gallery'
import { Photo } from '../components/Photo'
import { SHOP } from '../shop'
import { usePageTitle } from '../usePageTitle'
import { NotFoundPage } from './NotFoundPage'

export function AlbumCategoryPage({ category }: { category: AlbumCategory }) {
  usePageTitle(category.name)
  return (
    <section className="band tall">
      <div className="intro">
        <h1>{category.name}</h1>
        <p>{category.intro}</p>
      </div>
      {category.albums.length ? (
        <ul className="albums">
          {category.albums.map((album) => (
            <li key={album.id}>
              <Link to={`${category.path}/${album.id}`}>
                <div className="album-cover">
                  {album.photos.slice(0, 3).map((p) => <Photo key={p.name} name={p.name} alt="" />)}
                </div>
                <h2>{album.title}</h2>
                <p>{album.photos.length} φωτογραφίες</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="soon">
          <p>Οι φωτογραφίες θα ανέβουν σύντομα. Μέχρι τότε, πείτε μας τι έχετε στο μυαλό σας.</p>
          <a className="button" href={SHOP.phoneHref}>Καλέστε {SHOP.phone}</a>
        </div>
      )}
    </section>
  )
}

export function AlbumPage({ category }: { category: AlbumCategory }) {
  const { id } = useParams()
  const album = category.albums.find((a) => a.id === id)
  usePageTitle(album?.title ?? category.name)
  if (!album) return <NotFoundPage />
  return (
    <section className="band">
      <Link to={category.path}>{category.name}</Link>
      <div className="intro">
        <h1>{album.title}</h1>
        <p>{album.description}</p>
      </div>
      <Gallery photos={album.photos} full />
    </section>
  )
}
