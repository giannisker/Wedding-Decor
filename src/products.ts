export type CategoryId = 'foremata' | 'koustoumia' | 'set' | 'lampades' | 'valitsakia' | 'biskota'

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
  { id: 'lampades', name: 'Λαμπάδες και κεριά', image: 'gamos-7' },
  { id: 'valitsakia', name: 'Βαλιτσάκια' },
  { id: 'biskota', name: 'Μπισκότα', image: 'vaptisi-2' },
]

const shots = (code: string, ...numbers: number[]) => numbers.map((n) => `${code}-${n}`)

export const PRODUCTS: Product[] = [
  {
    id: 'forema-8501',
    category: 'foremata',
    name: 'Λευκό φόρεμα με φιόγκο',
    description: 'Λευκό φόρεμα με φαρδιά φούστα, τούλι στο τελείωμα και μεγάλο φιόγκο στην πλάτη. Στις φωτογραφίες συνδυάζεται με ασορτί κορδέλα μαλλιών. Κωδικός 8501.',
    images: shots('8501', 1, 4, 2, 5, 3, 6, 7),
    sized: true,
  },
  {
    id: 'forema-8503',
    category: 'foremata',
    name: 'Ροζ φόρεμα με πουά τούλι',
    description: 'Απαλό ροζ φόρεμα με πουά τούλι, φουσκωτά μανίκια και κεντημένη ζώνη στη μέση. Στις φωτογραφίες συνδυάζεται με κορδέλα μαλλιών με λουλούδι. Κωδικός 8503.',
    images: shots('8503', 1, 5, 3, 4, 2),
    sized: true,
  },
  {
    id: 'forema-8504b',
    category: 'foremata',
    name: 'Κόκκινο φόρεμα με φιόγκο',
    description: 'Κόκκινο φόρεμα με γυαλάδα, φουσκωτά μανίκια και φιόγκο στη μέση. Στις φωτογραφίες συνδυάζεται με ασορτί κορδέλα μαλλιών. Κωδικός 8504B.',
    images: ['8504b-1', 'pjm-1025', '8504b-2', 'pjm-1022', 'pjm-1030', 'pjm-1024'],
    sized: true,
  },
  {
    id: 'koustoumi-9501',
    category: 'koustoumia',
    name: 'Γκρι καρό κουστούμι',
    description: 'Καρό σακάκι και παντελόνι σε γκρι τόνους, με λευκό πουκάμισο, τραγιάσκα και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9501.',
    images: shots('9501', 1, 6, 5, 4, 2),
    sized: true,
  },
  {
    id: 'koustoumi-9503',
    category: 'koustoumia',
    name: 'Σκούρο μπλε κουστούμι',
    description: 'Σκούρο μπλε σακάκι και παντελόνι, με λευκό πουκάμισο, πουά φουλάρι, μαντιλάκι και διακοσμητική αλυσίδα με χάντρες. Κωδικός 9503.',
    images: shots('9503', 1, 4, 2, 3),
    sized: true,
  },
  {
    id: 'koustoumi-9504',
    category: 'koustoumia',
    name: 'Σύνολο με γιλέκο και τιράντες',
    description: 'Γκρι γιλέκο με μικρό σχέδιο, λευκό πουκάμισο, λευκό παντελόνι με τιράντες και μαύρη τραγιάσκα. Κωδικός 9504.',
    images: shots('9504', 1, 5, 3, 4, 6),
    sized: true,
  },
  {
    id: 'set-9501',
    category: 'set',
    name: 'Σετ πετσέτες με καρό ύφασμα',
    description: 'Λευκές πετσέτες με καρό λεπτομέρεια και κουμπί, ασορτί με το γκρι καρό κουστούμι. Κωδικός SET-9501.',
    images: shots('set-9501', 1, 2),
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
