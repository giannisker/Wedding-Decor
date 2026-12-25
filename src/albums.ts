import siteText from '../assets/titles-and-credits.txt?raw'
import { parseSiteText, type Credit } from './siteText'

export interface AlbumPhoto {
  /** Name of a photo in public/images. */
  name: string
  alt: string
  /** wide: two columns, for landscape photos. big: two columns and two rows. */
  size?: 'wide' | 'big'
}

export interface Album {
  id: string
  /** Folder in assets/Albums. */
  folder: string
  title: string
  photos: AlbumPhoto[]
}

export interface AlbumCategory {
  path: string
  name: string
  albums: Album[]
}

const CREDITS = parseSiteText(siteText).credits

/** The album's photographer, from assets/titles-and-credits.txt. */
export const creditOf = (album: Album): Credit | undefined => CREDITS.find((c) => c.album === album.folder)

export const DECORATIONS: AlbumCategory = {
  path: '/stolismoi',
  name: 'Στολισμοί',
  albums: [
    {
      id: 'leyka-triantafylla',
      folder: 'Wedding 01',
      title: 'Γάμος με λευκά τριαντάφυλλα',
      photos: [
        { name: 'wedding-01-8', alt: 'Είσοδος εκκλησίας με ανθισμένη αψίδα, κολόνες και φανάρια', size: 'wide' },
        { name: 'wedding-01-4', alt: 'Νυφική ανθοδέσμη με λευκά τριαντάφυλλα και ευκάλυπτο' },
        { name: 'wedding-01-3', alt: 'Λευκές κολόνες με λουλούδια και χρυσά φανάρια' },
        { name: 'wedding-01-2', alt: 'Στολισμένο τραπέζι του μυστηρίου μέσα στην εκκλησία' },
        { name: 'wedding-01-7', alt: 'Λευκά κεριά με συνθέσεις λουλουδιών' },
        { name: 'wedding-01-5', alt: 'Λευκά τριαντάφυλλα και χρυσά φανάρια από κοντά' },
        { name: 'wedding-01-1', alt: 'Αψίδα με λευκά λουλούδια στην είσοδο της εκκλησίας' },
        { name: 'wedding-01-6', alt: 'Η στολισμένη εκκλησία το σούρουπο', size: 'wide' },
      ],
    },
  ],
}

export const BAPTISMS: AlbumCategory = {
  path: '/vaptiseis',
  name: 'Βαπτίσεις',
  albums: [
    {
      id: 'mov-vaptisi',
      folder: 'Baptism 01',
      title: 'Βάπτιση σε μοβ',
      photos: [
        { name: 'baptism-01-7', alt: 'Σύνθεση με μοβ, λευκά και χρυσά μπαλόνια έξω από την εκκλησία', size: 'big' },
        { name: 'baptism-01-3', alt: 'Κολυμπήθρα στολισμένη με μοβ φιόγκο και γυψοφίλη' },
        { name: 'baptism-01-1', alt: 'Μοβ τριαντάφυλλα με pampas και χρυσό φανάρι' },
        { name: 'baptism-01-4', alt: 'Τραπέζι με γλυκά και ξύλινα γράμματα' },
        { name: 'baptism-01-2', alt: 'Μοβ και ροζ γλυκά σε γυάλινο δίσκο' },
        { name: 'baptism-01-6', alt: 'Μοβ μπαλόνια με τριαντάφυλλα και ευκάλυπτο' },
        { name: 'baptism-01-5', alt: 'Μοβ και χρυσά μπαλόνια με τριαντάφυλλο από κοντά' },
      ],
    },
  ],
}

export const BIRTHDAYS: AlbumCategory = {
  path: '/genethlia',
  name: 'Γενέθλια',
  // Add the first birthday album here, in the same form as the ones above.
  albums: [],
}

export const ALBUM_CATEGORIES = [DECORATIONS, BAPTISMS, BIRTHDAYS]
