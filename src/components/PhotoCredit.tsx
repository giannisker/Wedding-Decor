import { creditOf, type Album } from '../albums'
import { Icon } from './Icon'

export function PhotoCredit({ album }: { album: Album }) {
  const credit = creditOf(album)
  if (!credit?.name) return null
  return (
    <p className="credit">
      <Icon name="camera" />
      <span>
        Φωτογραφίες:{' '}
        {credit.url ? <a href={credit.url} target="_blank" rel="noreferrer">{credit.name}</a> : credit.name}
      </span>
    </p>
  )
}
