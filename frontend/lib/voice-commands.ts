export type VoiceRole = 'farmer' | 'seller';

export type VoiceCommandMatch =
  | {
      type: 'navigate';
      id: string;
      href: string;
      labelKey: string;
      fallbackLabel: string;
    }
  | {
      type: 'switch_role';
      id: string;
      targetRole: VoiceRole;
      labelKey: string;
      fallbackLabel: string;
    };

interface CommandRule {
  id: string;
  role: VoiceRole;
  phrases: string[];
  action: VoiceCommandMatch;
}

const FARMER_COMMAND_RULES: CommandRule[] = [
  {
    id: 'farmer-switch-seller',
    role: 'farmer',
    phrases: [
      'switch to seller',
      'switch to vendor',
      'become seller',
      'seller mode',
      'vendor mode',
      'open seller mode',
      'విక్రేతగా మారు',
      'విక్రేత పాత్రకు మారు',
      'సెల్లర్‌గా మారు',
      'వ్యాపారిగా మారు',
      'విక్రేత',
    ],
    action: {
      type: 'switch_role',
      id: 'farmer-switch-seller',
      targetRole: 'seller',
      labelKey: 'dashboard.switchToSeller',
      fallbackLabel: 'Switch to Seller / Vendor',
    },
  },
  {
    id: 'farmer-market-prices',
    role: 'farmer',
    phrases: [
      'market prices',
      'market price',
      'mandi prices',
      'mandi price',
      'mandi rates',
      'mandi',
      'crop prices',
      'commodity prices',
      'మార్కెట్ ధరలు',
      'మండి ధరలు',
      'పంట ధరలు',
      'మార్కెట్ రేట్లు',
      'ధరలు',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-market-prices',
      href: '/dashboard/market-prices',
      labelKey: 'dashboard.marketPricesTile',
      fallbackLabel: 'Market Prices',
    },
  },
  {
    id: 'farmer-marketplace',
    role: 'farmer',
    phrases: [
      'marketplace',
      'agri store',
      'buy seeds',
      'fertilizers',
      'pesticides',
      'shop',
      'మార్కెట్‌ప్లేస్',
      'విత్తనాలు',
      'ఎరువులు',
      'మార్కెట్',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-marketplace',
      href: '/dashboard/marketplace',
      labelKey: 'dashboard.marketplaceTile',
      fallbackLabel: 'Marketplace',
    },
  },
  {
    id: 'farmer-equipment',
    role: 'farmer',
    phrases: [
      'farm equipment',
      'equipment',
      'machinery',
      'tractor',
      'harvester',
      'rent tractor',
      'వ్యవసాయ యంత్రాలు',
      'యంత్రాలు',
      'ట్రాక్టర్',
      'పరికరాలు',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-equipment',
      href: '/dashboard/machinery',
      labelKey: 'dashboard.equipmentTile',
      fallbackLabel: 'Farm Equipment',
    },
  },
  {
    id: 'farmer-labour',
    role: 'farmer',
    phrases: [
      'farm labour',
      'farm labor',
      'labour',
      'labor',
      'workers',
      'book labour',
      'hire workers',
      'వ్యవసాయ కూలీలు',
      'కూలీలు',
      'పనివారు',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-labour',
      href: '/dashboard/labour',
      labelKey: 'dashboard.labourTile',
      fallbackLabel: 'Farm Labour',
    },
  },
  {
    id: 'farmer-farm-services',
    role: 'farmer',
    phrases: [
      'farm services',
      'farm service',
      'open farm services',
      'open farm',
      'farm',
      'వ్యవసాయ సేవలు',
      'ఫార్మ్ సేవలు',
      'ఫార్మ్',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-farm-services',
      href: '/dashboard/farm-services',
      labelKey: 'nav.farm',
      fallbackLabel: 'Farm',
    },
  },
  {
    id: 'farmer-land',
    role: 'farmer',
    phrases: [
      'open farm land',
      'go to farm land',
      'farm land',
      'land',
      'rent land',
      'lease land',
      'my plots',
      'వ్యవసాయ భూమి',
      'భూమి',
      'పొలం',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-land',
      href: '/dashboard/farm',
      labelKey: 'dashboard.landTile',
      fallbackLabel: 'Farm Land',
    },
  },
  {
    id: 'farmer-schemes',
    role: 'farmer',
    phrases: [
      'government schemes',
      'govt schemes',
      'schemes',
      'subsidy',
      'rythu bharosa',
      'rythu bima',
      'pm kisan',
      'ప్రభుత్వ పథకాలు',
      'పథకాలు',
      'సబ్సిడీ',
      'రైతు భరోసా',
      'రైతు బీమా',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-schemes',
      href: '/dashboard/schemes',
      labelKey: 'dashboard.schemesTile',
      fallbackLabel: 'Government Schemes',
    },
  },
  {
    id: 'farmer-profile',
    role: 'farmer',
    phrases: [
      'my profile',
      'profile',
      'account',
      'language',
      'ప్రొఫైల్',
      'నా ప్రొఫైల్',
      'ఖాతా',
      'భాష',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-profile',
      href: '/dashboard/profile',
      labelKey: 'nav.profile',
      fallbackLabel: 'Profile',
    },
  },
  {
    id: 'farmer-home',
    role: 'farmer',
    phrases: [
      'home',
      'dashboard',
      'farmer dashboard',
      'go home',
      'main page',
      'హోమ్',
      'డ్యాష్‌బోర్డ్',
      'రైతు డ్యాష్‌బోర్డ్',
      'ముఖ్య పేజీ',
    ],
    action: {
      type: 'navigate',
      id: 'farmer-home',
      href: '/dashboard',
      labelKey: 'dashboard.titleFarmer',
      fallbackLabel: 'Farmer Dashboard',
    },
  },
];

const SELLER_COMMAND_RULES: CommandRule[] = [
  {
    id: 'seller-switch-farmer',
    role: 'seller',
    phrases: [
      'switch to farmer',
      'become farmer',
      'farmer mode',
      'back to farmer',
      'రైతుగా మారు',
      'రైతు పాత్రకు మారు',
      'ఫార్మర్‌గా మారు',
      'రైతు',
    ],
    action: {
      type: 'switch_role',
      id: 'seller-switch-farmer',
      targetRole: 'farmer',
      labelKey: 'dashboard.switchToFarmer',
      fallbackLabel: 'Switch to Farmer',
    },
  },
  {
    id: 'seller-add-product',
    role: 'seller',
    phrases: [
      'add product',
      'add new product',
      'new product',
      'post product',
      'ఉత్పత్తిని జోడించు',
      'కొత్త ఉత్పత్తి జోడించు',
      'ఉత్పత్తి చేర్చు',
    ],
    action: {
      type: 'navigate',
      id: 'seller-add-product',
      href: '/dashboard/seller/products?action=add',
      labelKey: 'seller.addProduct',
      fallbackLabel: 'Add Product',
    },
  },
  {
    id: 'seller-products',
    role: 'seller',
    phrases: [
      'my products',
      'products',
      'catalog',
      'inventory',
      'నా ఉత్పత్తులు',
      'ఉత్పత్తులు',
      'సరుకులు',
    ],
    action: {
      type: 'navigate',
      id: 'seller-products',
      href: '/dashboard/seller/products',
      labelKey: 'seller.myProducts',
      fallbackLabel: 'My Products',
    },
  },
  {
    id: 'seller-listings',
    role: 'seller',
    phrases: [
      'my listings',
      'all listings',
      'listings',
      'నా లిస్టింగ్‌లు',
      'లిస్టింగ్‌లు',
    ],
    action: {
      type: 'navigate',
      id: 'seller-listings',
      href: '/dashboard/seller/listings',
      labelKey: 'seller.myListings',
      fallbackLabel: 'My Listings',
    },
  },
  {
    id: 'seller-produce',
    role: 'seller',
    phrases: [
      'farmer produce',
      'produce',
      'farm produce',
      'crop produce',
      'రైతు ఉత్పత్తులు',
      'పంట ఉత్పత్తులు',
      'పంట దిగుబడి',
    ],
    action: {
      type: 'navigate',
      id: 'seller-produce',
      href: '/dashboard/seller/leads',
      labelKey: 'seller.farmerProduce',
      fallbackLabel: 'Farmer Produce',
    },
  },
  {
    id: 'seller-add-equipment',
    role: 'seller',
    phrases: [
      'add equipment rental',
      'add rental equipment',
      'add equipment',
      'add machinery',
      'post equipment',
      'యంత్రాల అద్దె జోడించు',
      'యంత్రాన్ని జోడించు',
      'కొత్త యంత్రం జోడించు',
      'పరికరం చేర్చు',
    ],
    action: {
      type: 'navigate',
      id: 'seller-add-equipment',
      href: '/dashboard/seller/equipment?action=add',
      labelKey: 'seller.addEquipment',
      fallbackLabel: 'Add Equipment Rental',
    },
  },
  {
    id: 'seller-equipment',
    role: 'seller',
    phrases: [
      'equipment rental',
      'rental equipment',
      'farm equipment',
      'equipment management',
      'my equipment',
      'equipment',
      'machinery',
      'యంత్రాల అద్దె',
      'యంత్రాల నిర్వహణ',
      'వ్యవసాయ యంత్రాలు',
      'నా యంత్రాలు',
      'యంత్రాలు',
      'ట్రాక్టర్లు',
    ],
    action: {
      type: 'navigate',
      id: 'seller-equipment',
      href: '/dashboard/seller/equipment',
      labelKey: 'seller.equipmentRental',
      fallbackLabel: 'Equipment Rental',
    },
  },
  {
    id: 'seller-post-land',
    role: 'seller',
    phrases: [
      'post land',
      'add land',
      'list land',
      'post farm land',
      'భూమిని పోస్ట్ చేయి',
      'భూమిని జోడించు',
      'కొత్త భూమి పోస్ట్',
    ],
    action: {
      type: 'navigate',
      id: 'seller-post-land',
      href: '/dashboard/seller/land?action=add',
      labelKey: 'seller.postLand',
      fallbackLabel: 'Post Land',
    },
  },
  {
    id: 'seller-land',
    role: 'seller',
    phrases: [
      'farm land',
      'land management',
      'my land',
      'land listings',
      'land',
      'భూమి నిర్వహణ',
      'వ్యవసాయ భూమి',
      'నా భూమి',
      'భూమి',
    ],
    action: {
      type: 'navigate',
      id: 'seller-land',
      href: '/dashboard/seller/land',
      labelKey: 'dashboard.landTile',
      fallbackLabel: 'Farm Land',
    },
  },
  {
    id: 'seller-farm',
    role: 'seller',
    phrases: [
      'farm services',
      'farm',
      'వ్యవసాయ సేవలు',
      'ఫార్మ్',
    ],
    action: {
      type: 'navigate',
      id: 'seller-farm',
      href: '/dashboard/seller/farm',
      labelKey: 'nav.farm',
      fallbackLabel: 'Farm',
    },
  },
  {
    id: 'seller-profile',
    role: 'seller',
    phrases: [
      'my profile',
      'profile',
      'business profile',
      'account',
      'language',
      'ప్రొఫైల్',
      'నా ప్రొఫైల్',
      'వ్యాపార ప్రొఫైల్',
      'ఖాతా',
      'భాష',
    ],
    action: {
      type: 'navigate',
      id: 'seller-profile',
      href: '/dashboard/profile',
      labelKey: 'nav.profile',
      fallbackLabel: 'Profile',
    },
  },
  {
    id: 'seller-home',
    role: 'seller',
    phrases: [
      'seller dashboard',
      'dashboard',
      'home',
      'go home',
      'విక్రేత డ్యాష్‌బోర్డ్',
      'డ్యాష్‌బోర్డ్',
      'హోమ్',
    ],
    action: {
      type: 'navigate',
      id: 'seller-home',
      href: '/dashboard',
      labelKey: 'dashboard.titleSeller',
      fallbackLabel: 'Seller Dashboard',
    },
  },
];

function normalizeSpeechText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[.,!?।|"'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchVoiceCommand(
  rawTranscript: string,
  role: VoiceRole
): VoiceCommandMatch | null {
  const transcript = normalizeSpeechText(rawTranscript);
  if (!transcript) return null;

  const rules = role === 'seller' ? SELLER_COMMAND_RULES : FARMER_COMMAND_RULES;

  // Score longest phrase match first so multi-word phrases win cleanly over single-word ones
  let bestMatch: { action: VoiceCommandMatch; phraseLength: number } | null = null;

  for (const rule of rules) {
    for (const phrase of rule.phrases) {
      const normalizedPhrase = normalizeSpeechText(phrase);
      if (!normalizedPhrase) continue;

      const isAsciiPhrase = /^[a-z0-9 ]+$/.test(normalizedPhrase);
      const matched = isAsciiPhrase
        ? new RegExp(`(^|\\s)${normalizedPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(
            transcript
          )
        : transcript.includes(normalizedPhrase);

      if (matched) {
        if (!bestMatch || normalizedPhrase.length > bestMatch.phraseLength) {
          bestMatch = {
            action: rule.action,
            phraseLength: normalizedPhrase.length,
          };
        }
      }
    }
  }

  return bestMatch ? bestMatch.action : null;
}

export function getSuggestedVoiceCommands(role: VoiceRole, language: string): string[] {
  if (language === 'te') {
    return role === 'seller'
      ? [
          'నా ఉత్పత్తులు',
          'రైతు ఉత్పత్తులు',
          'యంత్రాల అద్దె',
          'వ్యవసాయ భూమి',
          'నా లిస్టింగ్‌లు',
          'రైతుగా మారు',
        ]
      : [
          'వ్యవసాయ సేవలు',
          'వ్యవసాయ యంత్రాలు',
          'వ్యవసాయ భూమి',
          'వ్యవసాయ కూలీలు',
          'విక్రేతగా మారు',
        ];
  }

  return role === 'seller'
    ? [
        'My Products',
        'Farmer Produce',
        'Equipment Rental',
        'Farm Land',
        'My Listings',
        'Switch to Farmer',
      ]
    : [
        'Farm Services',
        'Farm Equipment',
        'Farm Land',
        'Farm Labour',
        'Switch to Seller',
      ];
}
