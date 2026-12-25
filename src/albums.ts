export interface AlbumPhoto {
  /** Name of a photo in public/images. */
  name: string
  alt: string
  /** wide: two columns, for landscape photos. big: two columns and two rows. */
  size?: 'wide' | 'big'
}

export interface Album {
  id: string
  title: string
  description: string
  photos: AlbumPhoto[]
}

export interface AlbumCategory {
  path: string
  name: string
  intro: string
  albums: Album[]
}

export const DECORATIONS: AlbumCategory = {
  path: '/stolismoi',
  name: 'Στολισμοί',
  intro: 'Στολισμοί γάμου, από την είσοδο της εκκλησίας μέχρι το τραπέζι του μυστηρίου.',
  albums: [
    {
      id: 'leyka-triantafylla',
      title: 'Γάμος με λευκά τριαντάφυλλα',
      description: 'Λευκά τριαντάφυλλα, ευκάλυπτος και χρυσά φανάρια σε πέτρινη εκκλησία.',
      photos: [
        { name: 'gamos-8', alt: 'Είσοδος εκκλησίας με ανθισμένη αψίδα, κολόνες και φανάρια', size: 'wide' },
        { name: 'gamos-4', alt: 'Νυφική ανθοδέσμη με λευκά τριαντάφυλλα και ευκάλυπτο' },
        { name: 'gamos-3', alt: 'Λευκές κολόνες με λουλούδια και χρυσά φανάρια' },
        { name: 'gamos-2', alt: 'Στολισμένο τραπέζι του μυστηρίου μέσα στην εκκλησία' },
        { name: 'gamos-7', alt: 'Λευκά κεριά με συνθέσεις λουλουδιών' },
        { name: 'gamos-5', alt: 'Λευκά τριαντάφυλλα και χρυσά φανάρια από κοντά' },
        { name: 'gamos-1', alt: 'Αψίδα με λευκά λουλούδια στην είσοδο της εκκλησίας' },
        { name: 'gamos-6', alt: 'Η στολισμένη εκκλησία το σούρουπο', size: 'wide' },
      ],
    },
  ],
}

export const BAPTISMS: AlbumCategory = {
  path: '/vaptiseis',
  name: 'Βαπτίσεις',
  intro: 'Στολισμοί βάπτισης: κολυμπήθρα, μπαλόνια, λουλούδια και τραπέζι με γλυκά.',
  albums: [
    {
      id: 'mov-vaptisi',
      title: 'Βάπτιση σε μοβ',
      description: 'Μοβ τριαντάφυλλα, γυψοφίλη, μπαλόνια και γλυκά στα ίδια χρώματα.',
      photos: [
        { name: 'vaptisi-7', alt: 'Σύνθεση με μοβ, λευκά και χρυσά μπαλόνια έξω από την εκκλησία', size: 'big' },
        { name: 'vaptisi-3', alt: 'Κολυμπήθρα στολισμένη με μοβ φιόγκο και γυψοφίλη' },
        { name: 'vaptisi-1', alt: 'Μοβ τριαντάφυλλα με pampas και χρυσό φανάρι' },
        { name: 'vaptisi-4', alt: 'Τραπέζι με γλυκά και ξύλινα γράμματα' },
        { name: 'vaptisi-2', alt: 'Μοβ και ροζ γλυκά σε γυάλινο δίσκο' },
        { name: 'vaptisi-6', alt: 'Μοβ μπαλόνια με τριαντάφυλλα και ευκάλυπτο' },
        { name: 'vaptisi-5', alt: 'Μοβ και χρυσά μπαλόνια με τριαντάφυλλο από κοντά' },
      ],
    },
  ],
}

export const BIRTHDAYS: AlbumCategory = {
  path: '/genethlia',
  name: 'Γενέθλια',
  intro: 'Διοργάνωση και στολισμός για γενέθλια.',
  // Add the first birthday album here, in the same form as the ones above.
  albums: [],
}

export const ALBUM_CATEGORIES = [DECORATIONS, BAPTISMS, BIRTHDAYS]
