import titles from '../assets/product-titles.txt?raw'
import { parseTitles, webName } from './photoNames'

export type CategoryId = 'foremata' | 'koustoumia' | 'set' | 'louloudia' | 'lampades' | 'valitsakia' | 'biskota'

export interface Category {
  id: CategoryId
  name: string
  /** Name of a photo in public/images; without one a drawing is shown. */
  image?: string
}

export interface Product {
  id: string
  category: CategoryId
  name: string
  description: string
  images: string[]
  /** Price in euro. While it is missing the site shows "Τιμή κατόπιν επικοινωνίας". */
  price?: number
  /** Asks for the child's age or size. */
  sized?: boolean
  /** No fixed design: the customer describes what they want. */
  madeToOrder?: boolean
}

export const CATEGORIES: Category[] = [
  { id: 'foremata', name: 'Φορέματα', image: '8503-1' },
  { id: 'koustoumia', name: 'Κουστούμια', image: '9504-1' },
  { id: 'set', name: 'Σετ βάπτισης', image: 'set-9501-1' },
  { id: 'louloudia', name: 'Λουλούδια', image: 'mikta-triantafylla' },
  { id: 'lampades', name: 'Λαμπάδες και κεριά', image: 'gamos-7' },
  { id: 'valitsakia', name: 'Βαλιτσάκια' },
  { id: 'biskota', name: 'Μπισκότα', image: 'vaptisi-2' },
]

const TITLES = parseTitles(titles)

/** Title and photos of the product whose line in assets/product-titles.txt has this file. */
function photosOf(file: string): { name: string; images: string[] } {
  const line = TITLES.find((t) => t.files.includes(file))
  return { name: line?.title || file, images: (line?.files ?? [file]).map(webName) }
}

export const PRODUCTS: Product[] = [
  {
    id: 'forema-8501',
    category: 'foremata',
    ...photosOf('8501-1.jpg'),
    description: 'Λευκό φόρεμα με φαρδιά φούστα, τούλι στο τελείωμα και μεγάλο φιόγκο στην πλάτη. Στις φωτογραφίες συνδυάζεται με ασορτί κορδέλα μαλλιών. Κωδικός 8501.',
    sized: true,
  },
  {
    id: 'forema-8503',
    category: 'foremata',
    ...photosOf('8503-1.jpg'),
    description: 'Απαλό ροζ φόρεμα με πουά τούλι, φουσκωτά μανίκια και κεντημένη ζώνη στη μέση. Στις φωτογραφίες συνδυάζεται με κορδέλα μαλλιών με λουλούδι. Κωδικός 8503.',
    sized: true,
  },
  {
    id: 'forema-8504b',
    category: 'foremata',
    ...photosOf('8504B-1.jpg'),
    description: 'Κόκκινο φόρεμα με γυαλάδα, φουσκωτά μανίκια και φιόγκο στη μέση. Στις φωτογραφίες συνδυάζεται με ασορτί κορδέλα μαλλιών. Κωδικός 8504B.',
    sized: true,
  },
  {
    id: 'koustoumi-9501',
    category: 'koustoumia',
    ...photosOf('9501-1.jpg'),
    description: 'Καρό σακάκι και παντελόνι σε γκρι τόνους, με λευκό πουκάμισο, τραγιάσκα και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9501.',
    sized: true,
  },
  {
    id: 'koustoumi-9503',
    category: 'koustoumia',
    ...photosOf('9503-1.jpg'),
    description: 'Σκούρο μπλε σακάκι και παντελόνι, με λευκό πουκάμισο, πουά φουλάρι, μαντιλάκι και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9503.',
    sized: true,
  },
  {
    id: 'koustoumi-9504',
    category: 'koustoumia',
    ...photosOf('9504-1.jpg'),
    description: 'Γκρι γιλέκο με μικρό σχέδιο, λευκό πουκάμισο, λευκό παντελόνι με τιράντες και μαύρη τραγιάσκα. Κωδικός 9504.',
    sized: true,
  },
  {
    id: 'set-9501',
    category: 'set',
    ...photosOf('SET-9501-1.jpg'),
    description: 'Λευκές πετσέτες με καρό λεπτομέρεια και κουμπί, ασορτί με το γκρι καρό κουστούμι. Κωδικός SET-9501.',
  },
  {
    id: 'triantafylla',
    category: 'louloudia',
    ...photosOf('roses.png'),
    description: 'Ανθοδέσμη με κόκκινα τριαντάφυλλα, κόκκινο περιτύλιγμα και κορδέλα.',
  },
  {
    id: 'mikta-triantafylla',
    category: 'louloudia',
    ...photosOf('Mikta Triantafylla.png'),
    description: 'Ανθοδέσμη με κόκκινα, κίτρινα, πορτοκαλί και φούξια τριαντάφυλλα, με λευκό περιτύλιγμα και κόκκινη κορδέλα.',
  },
  {
    id: 'triantafylla-krinoi',
    category: 'louloudia',
    ...photosOf('Kokkina Triantafylla leykoi krinoi.png'),
    description: 'Ανθοδέσμη με κόκκινα τριαντάφυλλα, λευκούς κρίνους και πρασινάδα, δεμένη με κόκκινη κορδέλα.',
  },
  {
    id: 'krinoi',
    category: 'louloudia',
    ...photosOf('Krinoi.png'),
    description: 'Ανθοδέσμη με λευκούς κρίνους και πρασινάδα.',
  },
  {
    id: 'toulipes',
    category: 'louloudia',
    ...photosOf('Toulipes.png'),
    description: 'Ανθοδέσμη με τουλίπες σε κόκκινο, ροζ, φούξια και κίτρινο, με λευκό περιτύλιγμα και κόκκινη κορδέλα.',
  },
  {
    id: 'mikta-louloudia',
    category: 'louloudia',
    ...photosOf('Mikta louloudia.png'),
    description: 'Ανθοδέσμη με ζέρμπερες σε κοραλί χρώμα, κρίνους, αλστρομέριες και πρασινάδα.',
  },
  {
    id: 'lampades',
    category: 'lampades',
    name: 'Λαμπάδες και κεριά',
    description: 'Πείτε μας αν είναι για γάμο ή βάπτιση, ποια χρώματα θέλετε και πόσα κομμάτια χρειάζεστε. Η φωτογραφία είναι από στολισμό μας.',
    images: ['gamos-7'],
    madeToOrder: true,
  },
  {
    id: 'valitsakia',
    category: 'valitsakia',
    name: 'Βαλιτσάκι βάπτισης',
    description: 'Πείτε μας το χρώμα και το θέμα που έχετε στο μυαλό σας, για να σας προτείνουμε διαθέσιμα σχέδια.',
    images: [],
    madeToOrder: true,
  },
  {
    id: 'biskota',
    category: 'biskota',
    name: 'Μπισκότα',
    description: 'Πείτε μας τα χρώματα, το θέμα και την ποσότητα που θέλετε. Η φωτογραφία με τα γλυκά είναι από βάπτιση που στολίσαμε.',
    images: ['vaptisi-2'],
    madeToOrder: true,
  },
]

const euro = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR' })

export const priceLabel = (product: Product) =>
  product.price === undefined ? 'Τιμή κατόπιν επικοινωνίας' : euro.format(product.price)

export const formatEuro = (amount: number) => euro.format(amount)
