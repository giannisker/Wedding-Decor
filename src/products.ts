import siteText from '../assets/titles-and-credits.txt?raw'
import { parseSiteText, webName } from './siteText'

export type CategoryId = 'foremata' | 'koustoumia' | 'set' | 'louloudia' | 'lampades' | 'valitsakia' | 'biskota'

export interface Category {
  id: CategoryId
  name: string
  /** Name of a photo in public/images. */
  image: string
}

export interface Product {
  id: string
  category: CategoryId
  name: string
  description: string
  images: string[]
  /** Price in euro, per piece. */
  price: number
  /** Asks for a size, one of SIZES. */
  sized?: boolean
  /** Question the customer must answer in their own words, such as a colour. */
  question?: string
}

export const SIZES = ['S', 'M', 'L']

export const CATEGORIES: Category[] = [
  { id: 'foremata', name: 'Φορέματα', image: '8503-1' },
  { id: 'koustoumia', name: 'Κουστούμια', image: '9504-1' },
  { id: 'set', name: 'Σετ βάπτισης', image: 'set-9501-1' },
  { id: 'louloudia', name: 'Λουλούδια', image: 'mikta-triantafylla' },
  { id: 'lampades', name: 'Λαμπάδες και κεριά', image: 'wedding-01-7' },
  { id: 'valitsakia', name: 'Βαλιτσάκια', image: 'valitsa-cwf-800x900' },
  { id: 'biskota', name: 'Μπισκότα', image: 'baptism-01-2' },
]

const TITLES = parseSiteText(siteText).products

/** Title and photos of the product whose line in assets/titles-and-credits.txt has this file. */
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
    price: 100,
    sized: true,
  },
  {
    id: 'forema-8503',
    category: 'foremata',
    ...photosOf('8503-1.jpg'),
    description: 'Απαλό ροζ φόρεμα με πουά τούλι, φουσκωτά μανίκια και κεντημένη ζώνη στη μέση. Στις φωτογραφίες συνδυάζεται με κορδέλα μαλλιών με λουλούδι. Κωδικός 8503.',
    price: 100,
    sized: true,
  },
  {
    id: 'forema-8504b',
    category: 'foremata',
    ...photosOf('8504B-1.jpg'),
    description: 'Κόκκινο φόρεμα με γυαλάδα, φουσκωτά μανίκια και φιόγκο στη μέση. Στις φωτογραφίες συνδυάζεται με ασορτί κορδέλα μαλλιών. Κωδικός 8504B.',
    price: 100,
    sized: true,
  },
  {
    id: 'koustoumi-9501',
    category: 'koustoumia',
    ...photosOf('9501-1.jpg'),
    description: 'Καρό σακάκι και παντελόνι σε γκρι τόνους, με λευκό πουκάμισο, τραγιάσκα και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9501.',
    price: 100,
    sized: true,
  },
  {
    id: 'koustoumi-9503',
    category: 'koustoumia',
    ...photosOf('9503-1.jpg'),
    description: 'Σκούρο μπλε σακάκι και παντελόνι, με λευκό πουκάμισο, πουά φουλάρι, μαντιλάκι και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9503.',
    price: 100,
    sized: true,
  },
  {
    id: 'koustoumi-9504',
    category: 'koustoumia',
    ...photosOf('9504-1.jpg'),
    description: 'Γκρι γιλέκο με μικρό σχέδιο, λευκό πουκάμισο, λευκό παντελόνι με τιράντες και μαύρη τραγιάσκα. Κωδικός 9504.',
    price: 100,
    sized: true,
  },
  {
    id: 'set-9501',
    category: 'set',
    ...photosOf('SET-9501-1.jpg'),
    description: 'Λευκές πετσέτες με καρό λεπτομέρεια και κουμπί, ασορτί με το γκρι καρό κουστούμι. Κωδικός SET-9501.',
    price: 100,
  },
  {
    id: 'triantafylla',
    category: 'louloudia',
    ...photosOf('roses.png'),
    description: 'Ανθοδέσμη με κόκκινα τριαντάφυλλα, κόκκινο περιτύλιγμα και κορδέλα.',
    price: 100,
  },
  {
    id: 'mikta-triantafylla',
    category: 'louloudia',
    ...photosOf('Mikta Triantafylla.png'),
    description: 'Ανθοδέσμη με κόκκινα, κίτρινα, πορτοκαλί και φούξια τριαντάφυλλα, με λευκό περιτύλιγμα και κόκκινη κορδέλα.',
    price: 100,
  },
  {
    id: 'triantafylla-krinoi',
    category: 'louloudia',
    ...photosOf('Kokkina Triantafylla leykoi krinoi.png'),
    description: 'Ανθοδέσμη με κόκκινα τριαντάφυλλα, λευκούς κρίνους και πρασινάδα, δεμένη με κόκκινη κορδέλα.',
    price: 100,
  },
  {
    id: 'krinoi',
    category: 'louloudia',
    ...photosOf('Krinoi.png'),
    description: 'Ανθοδέσμη με λευκούς κρίνους και πρασινάδα.',
    price: 100,
  },
  {
    id: 'toulipes',
    category: 'louloudia',
    ...photosOf('Toulipes.png'),
    description: 'Ανθοδέσμη με τουλίπες σε κόκκινο, ροζ, φούξια και κίτρινο, με λευκό περιτύλιγμα και κόκκινη κορδέλα.',
    price: 100,
  },
  {
    id: 'mikta-louloudia',
    category: 'louloudia',
    ...photosOf('Mikta louloudia.png'),
    description: 'Ανθοδέσμη με ζέρμπερες σε κοραλί χρώμα, κρίνους, αλστρομέριες και πρασινάδα.',
    price: 100,
  },
  {
    id: 'lampades',
    category: 'lampades',
    name: 'Λαμπάδες και κεριά',
    description: 'Πείτε μας αν είναι για γάμο ή βάπτιση, ποια χρώματα θέλετε και πόσα κομμάτια χρειάζεστε. Η φωτογραφία είναι από στολισμό μας.',
    price: 100,
    images: ['wedding-01-7'],
    question: 'Χρώμα και θέμα',
  },
  {
    id: 'valitsa-lefki',
    category: 'valitsakia',
    ...photosOf('valitsa-trolei-vaptisis-lefki.jpg'),
    description: 'Λευκή βαλίτσα με ρόδες και πτυσσόμενο χερούλι.',
    price: 100,
  },
  {
    id: 'valitsa-roz',
    category: 'valitsakia',
    ...photosOf('valitsa-trolei-vaptisis-roz.jpg'),
    description: 'Ροζ βαλίτσα με ρόδες και πτυσσόμενο χερούλι.',
    price: 100,
  },
  {
    id: 'valitsa-monogramma',
    category: 'valitsakia',
    ...photosOf('boho_monogramma-800x900.jpg'),
    description: 'Σκούρα μπλε βαλίτσα με χρυσό μονόγραμμα, μπεζ φιόγκο και αποξηραμένα στάχυα. Στη φωτογραφία συνδυάζεται με ασορτί λαμπάδα.',
    price: 100,
    question: 'Γράμμα για το μονόγραμμα',
  },
  {
    id: 'valitsa-arkoudaki',
    category: 'valitsakia',
    ...photosOf('valitsa_cwf-800x900.jpg'),
    description: 'Μπεζ βαλίτσα με μεγάλο υφασμάτινο φιόγκο και σχέδιο με αρκουδάκι.',
    price: 100,
  },
  {
    id: 'biskota',
    category: 'biskota',
    name: 'Μπισκότα',
    description: 'Πείτε μας τα χρώματα, το θέμα και την ποσότητα που θέλετε. Η φωτογραφία με τα γλυκά είναι από βάπτιση που στολίσαμε.',
    price: 100,
    images: ['baptism-01-2'],
    question: 'Χρώμα και θέμα',
  },
]

const euro = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR', trailingZeroDisplay: 'stripIfInteger' })

export const formatEuro = (amount: number) => euro.format(amount)
