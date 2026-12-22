import { GovernmentScheme, SchemeFilterType } from "@/types/government-scheme";

/**
 * Verified Government Schemes Dataset (Telangana State Prioritized + Central Schemes)
 * Sourced strictly from official government portals:
 * - Telangana Agriculture & Rythu Bharosa (https://rythubharosa.telangana.gov.in/, https://agri.telangana.gov.in/)
 * - TSSPDCL Telangana Energy Dept (https://www.tssspdcl.com/)
 * - PM-KISAN (https://www.pmkisan.gov.in/)
 * - PMFBY (https://pmfby.gov.in/)
 * - PMKSY (https://pmksy.gov.in/)
 * - myScheme / KCC (https://www.myscheme.gov.in/schemes/kcc)
 * - Maandhan (https://maandhan.in/)
 * - Agri Infra Fund (https://agriinfra.dac.gov.in/)
 * - SMAM Machinery Portal (https://agrimachinery.nic.in/)
 *
 * NOTE: RaituSevak360 provides curated informational discovery only.
 * Official eligibility determinations and applications occur strictly on government portals.
 */
export const VERIFIED_GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: "rythu-bharosa",
    name: "Telangana Rythu Bharosa Scheme",
    shortName: "Rythu Bharosa",
    shortDescription:
      "Flagship investment assistance scheme by the Government of Telangana providing ₹12,000 per acre annually to farmers with cultivable agricultural land across two crop seasons.",
    detailedObjectives: [
      "Provide timely direct financial investment support ahead of Kharif (Vanakalam) and Rabi (Yasangi) sowing seasons.",
      "Reduce farmer dependence on high-interest private credit for procuring seeds, fertilizers, pesticides, and field preparation.",
      "Ensure transparent disbursement strictly to active, cultivable agricultural land parcels recorded in state revenue databases.",
    ],
    governmentLevel: "state",
    ministry: "Department of Agriculture & Co-operation, Government of Telangana",
    department: "Commissionerate of Agriculture, Telangana",
    stateName: "Telangana",
    status: "active",
    categories: ["Input Support", "State Welfare", "Direct Benefit Transfer"],
    crops: ["Paddy", "Cotton", "Chilli", "Maize", "Red Gram", "Groundnut", "All Crops"],
    benefit: {
      headline: "₹12,000 per acre per year direct investment support",
      description:
        "Financial assistance of ₹12,000 per acre per annum credited via Direct Benefit Transfer (DBT) in two seasonal installments of ₹6,000 per acre each for Kharif (Vanakalam) and Rabi (Yasangi).",
      amountOrSubsidy: "₹12,000 / acre / year",
      paymentFrequency: "₹6,000 per acre per season (Kharif & Rabi)",
    },
    eligibility: {
      targetBeneficiaries: [
        "Resident landowning farmers (Pattadars) in Telangana cultivating agricultural land",
        "Recognition of Forest Rights (ROFR) patta holders actively cultivating forest land",
        "Cultivators verified against official state land records and satellite/field cultivability checks",
      ],
      landholdingRequirement:
        "Cultivable agricultural land in Telangana updated in the official state land records portal (Bhu Bharati / Dharani).",
      locationState: "Telangana",
      incomeOrExclusions: [
        "Non-cultivable lands, real estate layouts, industrial, residential, and barren parcels are excluded",
        "Government-acquired or non-agricultural commercial properties are excluded",
      ],
      otherConditions: [
        "Land must be active arable farmland verified by the village Agriculture Extension Officer (AEO)",
        "Aadhaar-linked bank account must be active and seeded with Pattadar passbook records",
      ],
    },
    documents: [
      {
        name: "e-Pattadar Passbook / Bhu Bharati / Dharani Record",
        mandatory: true,
        description: "Official Telangana landholding record showing cultivable extent",
      },
      {
        name: "Aadhaar Card",
        mandatory: true,
        description: "Identity verification linked with agricultural registry",
      },
      {
        name: "Active Bank Account Passbook",
        mandatory: true,
        description: "Bank account details for DBT seasonal installment transfer",
      },
    ],
    importantDates: {
      applicationDeadline: "Seasonal synchronization with Kharif and Rabi schedules",
      schemePeriod: "Bi-annual (Vanakalam & Yasangi seasons)",
      isOngoing: true,
      details:
        "Existing verified Pattadar passbooks are synchronized with land records; new entries and grievances are routed via Gram Sabhas, Praja Palana centres, or local AEO offices.",
    },
    howToApply: {
      summary:
        "Primary Pattadars are synchronized through official state land records; new registrations and updates are submitted through local Gram Sabhas, Mandal Agriculture Offices, or the official Telangana portal.",
      steps: [
        "Confirm your cultivable land particulars in the Telangana state land records system.",
        "Ensure Aadhaar and bank account details are linked with your passbook record.",
        "For new land entries or tenant/ROFR updates, contact the local Agriculture Extension Officer (AEO) or designated Praja Palana / Gram Sabha desk.",
        "Verify benefit and disbursement updates exclusively on the official Telangana Rythu Bharosa portal.",
      ],
      portalName: "Telangana Rythu Bharosa Official Portal",
      officialPortalUrl: "https://rythubharosa.telangana.gov.in/",
      note: "RaituSevak360 does not process applications. All beneficiary verification happens via official Telangana Government channels.",
    },
    officialWebsite: "https://rythubharosa.telangana.gov.in/",
    officialApplicationUrl: "https://rythubharosa.telangana.gov.in/",
    helpline: {
      number: "040-23383520",
      label: "Telangana Agriculture Commissionerate (Kisan Call Centre: 1800-180-1551)",
      hours: "10:00 AM - 5:30 PM on working days",
    },
    source: {
      name: "Government of Telangana Official Portal",
      url: "https://rythubharosa.telangana.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Telangana", "State", "Active", "Investment Support", "DBT"],
    localizedTe: {
      name: "తెలంగాణ రైతు భరోసా పథకం",
      shortName: "రైతు భరోసా",
      ministry: "వ్యవసాయ మరియు సహకార శాఖ, తెలంగాణ ప్రభుత్వం",
      department: "వ్యవసాయ కమిషనరేట్, తెలంగాణ",
      shortDescription:
        "సాగులో ఉన్న వ్యవసాయ భూమి గల తెలంగాణ రైతులకు ఖరీఫ్ మరియు రబీ సీజన్లలో ఎకరాకు ఏటా ₹12,000 పెట్టుబడి సాయం అందించే రాష్ట్ర ప్రభుత్వ ప్రధాన పథకం.",
      detailedObjectives: [
        "వానాకాలం (ఖరీఫ్) మరియు యాసంగి (రబీ) సాగుకు ముందు రైతులకు సమయానుకూల పెట్టుబడి సాయం అందించడం.",
        "విత్తనాలు, ఎరువులు మరియు వ్యవసాయ ఖర్చుల కోసం అధిక వడ్డీ అప్పులపై ఆధారపడటాన్ని తగ్గించడం.",
        "రాష్ట్ర భూ రికార్డుల ప్రకారం నిజమైన సాగు భూములకు పారదర్శకంగా నేరుగా బ్యాంకు ఖాతాల్లో సహాయం జమ చేయడం.",
      ],
      benefitHeadline: "ఎకరాకు ఏటా ₹12,000 ప్రత్యక్ష పెట్టుబడి సహాయం",
      benefitDescription:
        "అర్హులైన రైతుల బ్యాంకు ఖాతాలకు వానాకాలం మరియు యాసంగి సీజన్లలో ఎకరాకు ₹6,000 చొప్పున రెండు విడతలలో ఏటా ₹12,000 DBT ద్వారా జమ చేయబడుతుంది.",
      amountOrSubsidy: "ఎకరాకు ₹12,000 / సంవత్సరం",
      paymentFrequency: "ప్రతి సీజన్‌కు ఎకరాకు ₹6,000 (ఖరీఫ్ & రబీ)",
      targetBeneficiaries: [
        "సాగు భూమి కలిగిన తెలంగాణ రాష్ట్ర పట్టాదారు రైతులు",
        "అటవీ హక్కుల పట్టా (ROFR) కలిగి సాగు చేస్తున్న రైతులు",
        "రాష్ట్ర భూ రికార్డులు మరియు క్షేత్ర పరిశీలన ద్వారా ధృవీకరించబడిన సాగుదారులు",
      ],
      landholdingRequirement:
        "రాష్ట్ర అధికారిక భూ రికార్డుల పోర్టల్ (భూ భారతి / ధరణి)లో నమోదైన సాగుకు యోగ్యమైన వ్యవసాయ భూమి ఉండాలి.",
      locationState: "తెలంగాణ",
      incomeOrExclusions: [
        "సాగులో లేని భూములు, రియల్ ఎస్టేట్ లేఅవుట్లు, పారిశ్రామిక మరియు నివాస ప్లాట్లకు వర్తించదు",
        "ప్రభుత్వ స్వాధీనంలో ఉన్న లేదా వ్యవసాయేతర వాణిజ్య భూములు అనర్హులు",
      ],
      otherConditions: [
        "గ్రామ వ్యవసాయ విస్తరణ అధికారి (AEO) పరిశీలనలో సాగు భూమిగా నిర్ధారణ అయి ఉండాలి",
        "ఆధార్ మరియు పట్టాదారు పాస్‌బుక్‌తో అనుసంధానమైన క్రియాశీల బ్యాంకు ఖాతా అవసరం",
      ],
      documents: [
        {
          name: "ఈ-పట్టాదారు పాస్‌బుక్ / భూ రికార్డు",
          mandatory: true,
          description: "సాగు భూమి విస్తీర్ణాన్ని చూపే తెలంగాణ అధికారిక భూ రికార్డు",
        },
        {
          name: "ఆధార్ కార్డు",
          mandatory: true,
          description: "లబ్ధిదారుని గుర్తింపు మరియు KYC ధృవీకరణ కోసం",
        },
        {
          name: "బ్యాంకు ఖాతా పాస్‌బుక్",
          mandatory: true,
          description: "DBT ద్వారా నగదు జమ అయ్యే బ్యాంకు ఖాతా వివరాలు",
        },
      ],
      applicationDeadline: "ఖరీఫ్ మరియు రబీ సీజన్ల షెడ్యూల్ ప్రకారం",
      schemePeriod: "ద్వి-వార్షిక (వానాకాలం & యాసంగి)",
      howToApplySummary:
        "నమోదైన పట్టాదారు రైతుల వివరాలు భూ రికార్డుల ద్వారా అనుసంధానమవుతాయి. కొత్త మార్పులు లేదా వివరాల నమోదు కోసం గ్రామసభలు, ప్రజాపాలన లేదా మండల వ్యవసాయ అధికారిని సంప్రదించాలి.",
      howToApplySteps: [
        "తెలంగాణ రాష్ట్ర భూ రికార్డుల పోర్టల్‌లో మీ సాగు భూమి వివరాలను సరిచూసుకోండి.",
        "ఆధార్ మరియు బ్యాంకు ఖాతా వివరాలు పాస్‌బుక్‌తో అనుసంధానమైనట్లు నిర్ధారించుకోండి.",
        "కొత్త నమోదు లేదా సవరణల కోసం మీ గ్రామ AEO లేదా మండల వ్యవసాయ కార్యాలయాన్ని సంప్రదించండి.",
        "అధికారిక రైతు భరోసా పోర్టల్ ద్వారా చెల్లింపు స్థితిని తనిఖీ చేసుకోండి.",
      ],
      howToApplyNote:
        "రైతుసేవక్360 దరఖాస్తులను స్వీకరించదు; అన్ని ధృవీకరణలు అధికారిక తెలంగాణ ప్రభుత్వ పోర్టల్ ద్వారానే జరుగుతాయి.",
    },
  },
  {
    id: "rythu-bima",
    name: "Telangana Rythu Bima (Farmers Group Life Insurance)",
    shortName: "Rythu Bima",
    shortDescription:
      "State-funded group life insurance scheme for Telangana farmers aged 18 to 59 years, providing ₹5,00,000 financial security to the bereaved family upon natural or accidental death.",
    detailedObjectives: [
      "Provide immediate financial and social security to the family/nominee in the unfortunate demise of an enrolled farmer.",
      "Eliminate insurance premium burden on farmers as 100% annual premium is borne by the Government of Telangana.",
      "Ensure speedy, transparent claim settlement directly to the nominee bank account with Life Insurance Corporation of India (LIC).",
    ],
    governmentLevel: "state",
    ministry: "Department of Agriculture, Government of Telangana",
    department: "Agriculture & Farmers Welfare Dept with LIC of India",
    stateName: "Telangana",
    status: "active",
    categories: ["Life Insurance", "Social Security", "State Welfare"],
    crops: ["All Crops"],
    benefit: {
      headline: "₹5,00,000 life insurance cover at zero farmer premium",
      description:
        "Insured sum of ₹5,00,000 transferred via DBT directly to the designated nominee's bank account upon the enrolled farmer's natural or accidental death. Annual premium is fully paid by the state government.",
      amountOrSubsidy: "₹5,00,000 cover (₹0 premium)",
      paymentFrequency: "Annual state-funded policy coverage (Lump-sum claim payout)",
    },
    eligibility: {
      targetBeneficiaries: [
        "Enrolled Pattadar / ROFR agricultural farmers in Telangana",
        "Farmers strictly aged between 18 and 59 years during the policy enrollment window",
      ],
      landholdingRequirement:
        "Valid agricultural Pattadar Passbook or ROFR Patta recorded in Telangana land records.",
      locationState: "Telangana",
      incomeOrExclusions: [
        "Farmers below 18 years or 60 years and above are ineligible under age slab rules",
        "Individuals without valid Pattadar or ROFR agricultural records are excluded",
      ],
      otherConditions: [
        "Farmer must submit nominee particulars and Aadhaar via the local Agriculture Extension Officer (AEO)",
        "Nominee bank details and active Aadhaar seeding must be verified at Rythu Vedika / AEO cluster",
      ],
    },
    documents: [
      {
        name: "Pattadar Passbook / ROFR Patta",
        mandatory: true,
        description: "Proof of land ownership in Telangana",
      },
      {
        name: "Aadhaar Card (Farmer & Nominee)",
        mandatory: true,
        description: "Used for age verification (18-59 years) and nominee identity",
      },
      {
        name: "Nominee Bank Passbook Details",
        mandatory: true,
        description: "Required for direct settlement of ₹5 lakh claim",
      },
    ],
    importantDates: {
      applicationDeadline: "Annual enrollment / renewal window prior to August policy cycle",
      schemePeriod: "Annual LIC Group Policy Year (August to August)",
      isOngoing: true,
      details:
        "New Pattadars enrolled via local AEO at Rythu Vedika clusters prior to policy renewal cut-off.",
    },
    howToApply: {
      summary:
        "Farmers enroll through their cluster Agriculture Extension Officer (AEO) at Rythu Vedika using their Pattadar passbook and nominee details.",
      steps: [
        "Visit your village Rythu Vedika / Cluster Agriculture Extension Officer (AEO).",
        "Submit Aadhaar card copy (verifying age 18-59 years) and e-Pattadar Passbook.",
        "Submit the signed Rythu Bima nomination form with nominee name, Aadhaar, and bank details.",
        "In case of an insured claim, the nominee submits the death certificate and passbook to the AEO for online settlement.",
      ],
      portalName: "Telangana Agriculture / Rythu Bima Portal",
      officialPortalUrl: "https://rythubharosa.telangana.gov.in/",
      note: "Zero fee is charged to farmers for enrollment or claim processing.",
    },
    officialWebsite: "https://rythubharosa.telangana.gov.in/",
    officialApplicationUrl: "https://rythubharosa.telangana.gov.in/",
    helpline: {
      number: "040-23383520",
      label: "Telangana Agriculture Commissionerate / Local Rythu Vedika AEO",
      hours: "10:00 AM - 5:30 PM on working days",
    },
    source: {
      name: "myScheme & Government of Telangana",
      url: "https://www.myscheme.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Telangana", "State", "Active", "Life Insurance", "Rythu Bima"],
    localizedTe: {
      name: "తెలంగాణ రైతు బీమా పథకం",
      shortName: "రైతు బీమా",
      ministry: "వ్యవసాయ శాఖ, తెలంగాణ ప్రభుత్వం (LIC సహకారంతో)",
      department: "వ్యవసాయ మరియు రైతు సంక్షేమ శాఖ",
      shortDescription:
        "18 నుండి 59 ఏళ్ల మధ్య వయసు గల తెలంగాణ రైతులకు సహజ లేదా ప్రమాదవశాత్తు మరణం సంభవించినప్పుడు వారి నామినీ కుటుంబానికి ₹5,00,000 ఆర్థిక రక్షణ కల్పించే జీవిత బీమా పథకం.",
      detailedObjectives: [
        "రైతు అకాల మరణం సంభవించినప్పుడు బాధిత కుటుంబానికి తక్షణ ఆర్థిక భరోసా అందించడం.",
        "రైతులపై ఎలాంటి ప్రీమియం భారం లేకుండా మొత్తం వార్షిక బీమా ప్రీమియంను ప్రభుత్వమే చెల్లించడం.",
        "LIC సహకారంతో పారదర్శకంగా, వేగంగా నామినీ బ్యాంకు ఖాతాకు క్లెయిమ్ మొత్తాన్ని జమ చేయడం.",
      ],
      benefitHeadline: "ఎలాంటి ప్రీమియం లేకుండా ₹5,00,000 జీవిత బీమా రక్షణ",
      benefitDescription:
        "నమోదిత రైతు సహజ లేదా ప్రమాద మరణం చెందినప్పుడు నామినీ బ్యాంకు ఖాతాకు ₹5,00,000 నేరుగా జమ అవుతుంది. బీమా ప్రీమియం మొత్తం తెలంగాణ ప్రభుత్వమే చెల్లిస్తుంది.",
      amountOrSubsidy: "₹5,00,000 బీమా (₹0 ప్రీమియం)",
      paymentFrequency: "వార్షిక గ్రూప్ బీమా పాలసీ (క్లెయిమ్ చెల్లింపు)",
      targetBeneficiaries: [
        "తెలంగాణలో పట్టాదారు పాస్‌బుక్ లేదా ROFR పట్టా ఉన్న రైతులు",
        "పాలసీ నమోదు సమయంలో 18 నుండి 59 సంవత్సరాల మధ్య వయసు గల రైతులు",
      ],
      landholdingRequirement:
        "తెలంగాణ భూ రికార్డులలో నమోదైన చెల్లుబాటు అయ్యే పట్టాదారు పాస్‌బుక్ లేదా ROFR పట్టా.",
      locationState: "తెలంగాణ",
      incomeOrExclusions: [
        "18 ఏళ్ల లోపు లేదా 60 ఏళ్లు దాటిన రైతులు ఈ వయోపరిమితి కింద అర్హులు కారు",
        "చెల్లుబాటు అయ్యే పట్టాదారు లేదా ROFR రికార్డు లేనివారు అనర్హులు",
      ],
      otherConditions: [
        "రైతు వేదిక / గ్రామ వ్యవసాయ విస్తరణ అధికారి (AEO) వద్ద నామినీ వివరాలు నమోదు చేయించాలి",
        "రైతు మరియు నామినీ ఆధార్ వివరాలు సరిపోలాలి",
      ],
      documents: [
        {
          name: "పట్టాదారు పాస్‌బుక్ / ROFR పట్టా",
          mandatory: true,
          description: "తెలంగాణలో వ్యవసాయ భూమి యాజమాన్య పత్రం",
        },
        {
          name: "రైతు మరియు నామినీ ఆధార్ కార్డు",
          mandatory: true,
          description: "వయసు (18-59 ఏళ్లు) మరియు నామినీ గుర్తింపు కోసం",
        },
        {
          name: "నామినీ బ్యాంకు ఖాతా వివరాలు",
          mandatory: true,
          description: "బీమా మొత్తం జమ చేయడానికి",
        },
      ],
      applicationDeadline: "వార్షిక పాలసీ నవీకరణ గడువుకు ముందు",
      schemePeriod: "వార్షిక పాలసీ కాలం (ఆగస్టు నుండి ఆగస్టు వరకు)",
      howToApplySummary:
        "రైతులు తమ క్లస్టర్ వ్యవసాయ విస్తరణ అధికారి (AEO) వద్ద రైతు వేదికలో పాస్‌బుక్ మరియు నామినీ వివరాలతో నమోదు చేసుకోవచ్చు.",
      howToApplySteps: [
        "మీ గ్రామ రైతు వేదిక లేదా క్లస్టర్ AEO ను సంప్రదించండి.",
        "ఆధార్ కార్డు మరియు పట్టాదారు పాస్‌బుక్ కాపీని సమర్పించండి.",
        "నామినీ పేరు, ఆధార్ మరియు బ్యాంకు వివరాలతో నామినేషన్ ఫారాన్ని పూర్తి చేయండి.",
        "క్లెయిమ్ సందర్భంలో నామినీ మరణ ధృవీకరణ పత్రం మరియు పాస్‌బుక్ వివరాలను AEO కు అందించాలి.",
      ],
      howToApplyNote: "నమోదు లేదా క్లెయిమ్ కోసం ఎలాంటి రుసుము చెల్లించాల్సిన అవసరం లేదు.",
    },
  },
  {
    id: "telangana-free-power",
    name: "Telangana 24×7 Free Agricultural Power Scheme",
    shortName: "24×7 Free Power Scheme",
    shortDescription:
      "Uninterrupted free three-phase electricity supplied round the clock to agricultural borewells and pump-sets for eligible farmers across Telangana.",
    detailedObjectives: [
      "Eliminate recurring irrigation electricity expenses for cultivators across Telangana.",
      "Ensure reliable three-phase power supply to agricultural borewells and lift-irrigation motors.",
    ],
    governmentLevel: "state",
    ministry: "Energy Department, Government of Telangana",
    department: "TGSPDCL / TSSPDCL & TGNPDCL",
    stateName: "Telangana",
    status: "active",
    categories: ["Electricity Subsidy", "Irrigation Support", "State Welfare"],
    crops: ["All Crops", "Paddy", "Cotton", "Chilli", "Horticulture", "Maize"],
    benefit: {
      headline: "24×7 uninterrupted free agricultural power supply",
      description:
        "Free electricity provided to authorized Category LT-V agricultural borewells and pump-sets, eliminating agricultural power bills for eligible connections.",
      amountOrSubsidy: "100% Free Power (Zero Tariff)",
      paymentFrequency: "Continuous round-the-clock service",
    },
    eligibility: {
      targetBeneficiaries: [
        "Farmers in Telangana owning agricultural land with authorized pump-sets / borewells",
        "Holders of valid Category LT-V Agricultural electricity service connection",
      ],
      landholdingRequirement:
        "Cultivable agricultural land with installed irrigation borewell / open well pump-set.",
      locationState: "Telangana",
      incomeOrExclusions: [
        "Commercial and industrial connections are strictly excluded from free agricultural tariff",
        "Unauthorized power tapping or non-agricultural usage incurs penalties",
      ],
      otherConditions: [
        "Connection must be registered under Category LT-V (Agricultural)",
        "Motors must use compliant capacitor and starter safety equipment per Discom norms",
      ],
    },
    documents: [
      {
        name: "Pattadar Passbook / Land Record",
        mandatory: true,
        description: "Proof of agricultural land ownership in Telangana",
      },
      {
        name: "Electricity Service Connection Number (USC)",
        mandatory: true,
        description: "Existing agricultural service number for verification",
      },
      {
        name: "Aadhaar Card",
        mandatory: true,
        description: "Farmer identity verification",
      },
    ],
    importantDates: {
      applicationDeadline: "Continuous service throughout the year",
      schemePeriod: "Ongoing 24x7 service",
      isOngoing: true,
      details:
        "Existing LT-V connections receive zero-tariff billing automatically. New agricultural service applications are processed via Discom offices.",
    },
    howToApply: {
      summary:
        "Existing LT-V agricultural connections are covered automatically. New agricultural pump-set connections can be applied for on the official Discom portal or local Sub-Division office.",
      steps: [
        "Existing LT-V connections require no re-application.",
        "For a new agricultural connection, visit the official TGSPDCL (tssspdcl.com) or TGNPDCL portal.",
        "Select 'LT New Connection' -> Category LT-V (Agricultural) and submit Pattadar passbook and Aadhaar details.",
      ],
      portalName: "Telangana Discoms Official Portal",
      officialPortalUrl: "https://www.tssspdcl.com/",
      note: "Installing standard BIS capacitors is advised for motor safety and voltage stability.",
    },
    officialWebsite: "https://www.tssspdcl.com/",
    officialApplicationUrl: "https://www.tssspdcl.com/",
    helpline: {
      number: "1912",
      label: "Telangana Power Consumer Toll-Free Helpline",
      hours: "Available 24x7",
    },
    source: {
      name: "Government of Telangana Energy Dept & TGSPDCL",
      url: "https://www.tssspdcl.com/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Telangana", "State", "Active", "Free Electricity", "Irrigation"],
    localizedTe: {
      name: "తెలంగాణ 24×7 ఉచిత వ్యవసాయ విద్యుత్ పథకం",
      shortName: "24×7 ఉచిత విద్యుత్",
      ministry: "ఇంధన శాఖ, తెలంగాణ ప్రభుత్వం",
      department: "TGSPDCL & TGNPDCL",
      shortDescription:
        "తెలంగాణలోని అర్హులైన రైతుల వ్యవసాయ బోరుబావులు మరియు పంప్‌సెట్లకు 24 గంటలూ నాణ్యమైన ఉచిత త్రీ-ఫేజ్ విద్యుత్ సరఫరా.",
      detailedObjectives: [
        "సాగునీటి కోసం రైతులపై విద్యుత్ బిల్లుల భారాన్ని పూర్తిగా తొలగించడం.",
        "వ్యవసాయ పంప్‌సెట్లకు నిరంతర త్రీ-ఫేజ్ విద్యుత్ సరఫరా అందించడం.",
      ],
      benefitHeadline: "వ్యవసాయ పంప్‌సెట్లకు నిరంతర 24×7 ఉచిత విద్యుత్",
      benefitDescription:
        "అధికారిక కేటగిరీ LT-V వ్యవసాయ కనెక్షన్లకు ఎలాంటి విద్యుత్ బిల్లు లేకుండా ఉచిత సరఫరా అందించబడుతుంది.",
      amountOrSubsidy: "100% ఉచిత విద్యుత్",
      paymentFrequency: "నిరంతర సేవ",
      targetBeneficiaries: [
        "తెలంగాణలో వ్యవసాయ భూమి మరియు పంప్‌సెట్ కలిగిన రైతులు",
        "చెల్లుబాటు అయ్యే కేటగిరీ LT-V కనెక్షన్ గల రైతులు",
      ],
      landholdingRequirement: "బోరుబావి లేదా బావి ఉన్న సాగు భూమి.",
      locationState: "తెలంగాణ",
      incomeOrExclusions: [
        "వాణిజ్య మరియు పారిశ్రామిక కనెక్షన్లకు వర్తించదు",
        "అనధికార విద్యుత్ వినియోగం జరిమానాకు గురవుతుంది",
      ],
      otherConditions: [
        "కనెక్షన్ కేటగిరీ LT-V కింద నమోదై ఉండాలి",
        "మోటార్లకు సరైన కెపాసిటర్ మరియు స్టార్టర్ అమర్చి ఉండాలి",
      ],
      documents: [
        { name: "పట్టాదారు పాస్‌బుక్", mandatory: true, description: "సాగు భూమి యాజమాన్య పత్రం" },
        { name: "విద్యుత్ సర్వీస్ నంబర్ (USC)", mandatory: true, description: "కనెక్షన్ ధృవీకరణ కోసం" },
        { name: "ఆధార్ కార్డు", mandatory: true, description: "రైతు గుర్తింపు పత్రం" },
      ],
      applicationDeadline: "సంవత్సరం పొడవునా నిరంతర సేవ",
      schemePeriod: "నిరంతరం",
      howToApplySummary:
        "పాత LT-V కనెక్షన్లకు ఆటోమేటిక్‌గా ఉచిత విద్యుత్ వర్తిస్తుంది. కొత్త కనెక్షన్ కోసం అధికారిక డిస్కం పోర్టల్‌లో దరఖాస్తు చేయవచ్చు.",
      howToApplySteps: [
        "ఇప్పటికే ఉన్న LT-V కనెక్షన్లకు కొత్త దరఖాస్తు అవసరం లేదు.",
        "కొత్త కనెక్షన్ కోసం అధికారిక డిస్కం పోర్టల్ లేదా సబ్-డివిజన్ కార్యాలయాన్ని సంప్రదించండి.",
      ],
      howToApplyNote: "మోటార్ రక్షణ కోసం ప్రామాణిక కెపాసిటర్ వాడటం మంచిది.",
    },
  },
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    shortName: "PM-KISAN",
    shortDescription:
      "Central Sector income support scheme providing ₹6,000 per year in three equal ₹2,000 installments directly into Aadhaar-seeded bank accounts of landholder farmer families.",
    detailedObjectives: [
      "Supplement the financial needs of landholding farmers in procuring agricultural inputs for proper crop health and yield.",
      "Protect small and marginal farmers from falling into informal debt at the start of crop cycles.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare, Government of India",
    department: "Department of Agriculture & Farmers Welfare",
    stateName: "All India",
    status: "active",
    categories: ["Income Support", "Financial Assistance", "Direct Benefit Transfer"],
    crops: ["All Crops", "Paddy", "Cotton", "Wheat", "Maize", "Chilli", "Pulses"],
    benefit: {
      headline: "₹6,000 per year direct income support",
      description:
        "₹6,000 per annum payable in three equal four-monthly installments of ₹2,000 each directly into Aadhaar-seeded bank accounts via DBT.",
      amountOrSubsidy: "₹6,000 / year",
      paymentFrequency: "₹2,000 every 4 months (3 installments/year)",
    },
    eligibility: {
      targetBeneficiaries: [
        "Landholder farmer families owning cultivable land in their names",
        "Farmers whose land details are verified in state revenue records and who completed e-KYC",
      ],
      landholdingRequirement:
        "Cultivable landholding in applicant's family name per state land revenue records.",
      locationState: "All Indian States and Union Territories",
      incomeOrExclusions: [
        "Institutional landholders are excluded",
        "Former/present constitutional post holders, Ministers, MPs, MLAs, and Mayors are excluded",
        "Serving/retired Group A/B/C government & PSU employees and pensioners drawing ≥₹10,000/month (excluding MTS/Group D) are excluded",
        "Income tax payers in the last assessment year and registered professionals (Doctors, Engineers, Lawyers, CAs, Architects) are excluded",
      ],
      otherConditions: [
        "Mandatory e-KYC completion on PM-KISAN portal or CSC",
        "Active Aadhaar-seeded NPCI DBT enabled bank account",
      ],
    },
    documents: [
      {
        name: "Aadhaar Card",
        mandatory: true,
        description: "Mandatory for identity & e-KYC verification",
      },
      {
        name: "Land Ownership Record (Pattadar Passbook / RoR)",
        mandatory: true,
        description: "Official revenue land record showing cultivable land parcel",
      },
      {
        name: "Bank Account Passbook",
        mandatory: true,
        description: "Aadhaar-seeded DBT active savings account",
      },
    ],
    importantDates: {
      applicationDeadline: "Continuous enrollment throughout the year",
      schemePeriod: "Annual 3-installment cycle",
      isOngoing: true,
      details: "Farmers must keep e-KYC and land seeding updated on the PM-KISAN portal.",
    },
    howToApply: {
      summary:
        "Farmers can self-register via Farmers Corner on pmkisan.gov.in or through a local CSC / State Nodal Officer.",
      steps: [
        "Visit the official PM-KISAN portal (pmkisan.gov.in) and open 'Farmers Corner'.",
        "Select 'New Farmer Registration', enter Aadhaar number and mobile OTP.",
        "Provide State, District, Mandal/Block, Village, and Survey/Passbook land details.",
        "Complete e-KYC via Aadhaar OTP or nearest Common Service Centre (CSC).",
      ],
      portalName: "PM-KISAN Official Government Portal",
      officialPortalUrl: "https://www.pmkisan.gov.in/",
      note: "Do not share Aadhaar OTPs with unofficial apps or intermediaries.",
    },
    officialWebsite: "https://www.pmkisan.gov.in/",
    officialApplicationUrl: "https://www.pmkisan.gov.in/",
    helpline: {
      number: "155261",
      label: "PM-KISAN Toll-Free Helpline (Alt: 011-24300606)",
      hours: "24x7 automated / working-hour support",
    },
    source: {
      name: "PM-KISAN Official Portal & myScheme",
      url: "https://www.pmkisan.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Central", "Active", "DBT", "Income Support", "PM-KISAN"],
    localizedTe: {
      name: "ప్రధానమంత్రి కిసాన్ సమ్మాన్ నిధి (PM-KISAN)",
      shortName: "పీఎం-కిసాన్",
      ministry: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
      department: "వ్యవసాయ మరియు రైతు సంక్షేమ శాఖ",
      shortDescription:
        "భూమి కలిగిన అర్హులైన రైతు కుటుంబాలకు ఏటా ₹6,000 ఆర్థిక సహాయాన్ని మూడు సమాన విడతలుగా (ఒక్కో విడత ₹2,000) నేరుగా బ్యాంకు ఖాతాలో అందించే కేంద్ర పథకం.",
      detailedObjectives: [
        "పంట సాగు ఖర్చులు మరియు వ్యవసాయ ఉత్పాదకాల కొనుగోలుకు చిన్న, సన్నకారు రైతులకు ఆర్థిక చేయూత ఇవ్వడం.",
        "ప్రతి పంట కాలంలో అప్పుల భారం తగ్గించి రైతుల ఆదాయాన్ని బలోపేతం చేయడం.",
      ],
      benefitHeadline: "సంవత్సరానికి ₹6,000 ప్రత్యక్ష ఆదాయ సహాయం",
      benefitDescription:
        "ప్రతి 4 నెలలకు ₹2,000 చొప్పున ఏడాదికి ₹6,000 ఆధార్ అనుసంధానమైన బ్యాంకు ఖాతాల్లో DBT ద్వారా జమ చేయబడుతుంది.",
      amountOrSubsidy: "₹6,000 / సంవత్సరం",
      paymentFrequency: "ప్రతి 4 నెలలకు ₹2,000 (3 విడతలు)",
      targetBeneficiaries: [
        "తమ పేరుపై సాగు భూమి కలిగిన రైతు కుటుంబాలు",
        "భూ రికార్డుల ధృవీకరణ మరియు e-KYC పూర్తి చేసిన రైతులు",
      ],
      landholdingRequirement: "రాష్ట్ర రెవెన్యూ రికార్డుల ప్రకారం సాగుకు యోగ్యమైన భూమి కలిగి ఉండాలి.",
      locationState: "భారతదేశం అంతటా",
      incomeOrExclusions: [
        "సంస్థాగత భూయజమానులు మరియు ఆదాయపు పన్ను చెల్లింపుదారులు అనర్హులు",
        "రాజ్యాంగ పదవుల్లో ఉన్నవారు, ఎంపీలు, ఎమ్మెల్యేలు, ఉన్నత ప్రభుత్వ ఉద్యోగులు మరియు వైద్యులు/ఇంజనీర్లు వంటి వృత్తినిపుణులు అనర్హులు",
      ],
      otherConditions: [
        "PM-KISAN పోర్టల్ లేదా CSC వద్ద తప్పనిసరి e-KYC పూర్తి చేయాలి",
        "ఆధార్ సీడింగ్ ఉన్న NPCI DBT బ్యాంకు ఖాతా ఉండాలి",
      ],
      documents: [
        { name: "ఆధార్ కార్డు", mandatory: true, description: "గుర్తింపు & e-KYC కోసం తప్పనిసరి" },
        { name: "పట్టాదారు పాస్‌బుక్ / భూ రికార్డు", mandatory: true, description: "సాగు భూమి యాజమాన్య పత్రం" },
        { name: "బ్యాంకు పాస్‌బుక్", mandatory: true, description: "DBT ఆధార్ లింక్ అయిన ఖాతా" },
      ],
      applicationDeadline: "సంవత్సరం పొడవునా నమోదు అందుబాటులో ఉంది",
      schemePeriod: "వార్షిక 3 విడతలు",
      howToApplySummary:
        "రైతులు pmkisan.gov.in లోని 'Farmers Corner' ద్వారా లేదా సమీప మీసేవ / CSC కేంద్రంలో నమోదు చేసుకోవచ్చు.",
      howToApplySteps: [
        "అధికారిక వెబ్‌సైట్ pmkisan.gov.in ను సందర్శించి 'Farmers Corner' తెరవండి.",
        "'New Farmer Registration' ఎంచుకొని ఆధార్, మొబైల్ OTP నమోదు చేయండి.",
        "జిల్లా, మండలం, గ్రామం మరియు భూమి సర్వే నంబర్ వివరాలు నమోదు చేయండి.",
        "ఆధార్ OTP లేదా CSC ద్వారా e-KYC పూర్తి చేయండి.",
      ],
      howToApplyNote: "అనధికార యాప్‌లతో ఆధార్ OTP పంచుకోవద్దు.",
    },
  },
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    shortName: "PMFBY",
    shortDescription:
      "Affordable crop insurance coverage protecting farmers against yield losses from natural calamities, pests, and adverse weather at low farmer-share premiums.",
    detailedObjectives: [
      "Provide financial support to farmers suffering crop loss or damage arising out of unforeseen natural calamities.",
      "Stabilize farmer income across Kharif and Rabi seasons to encourage adoption of modern farming practices.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare, Government of India",
    department: "Department of Agriculture & Farmers Welfare",
    stateName: "Participating States",
    status: "active",
    categories: ["Crop Insurance", "Risk Mitigation", "Disaster Relief"],
    crops: ["Paddy", "Cotton", "Groundnut", "Pulses", "Maize", "Chilli", "Horticulture"],
    benefit: {
      headline: "Comprehensive crop insurance with capped farmer premium",
      description:
        "Uniform maximum farmer premium: 2% for Kharif food/oilseeds, 1.5% for Rabi food/oilseeds, and 5% for annual commercial/horticultural crops; remaining premium balance subsidized by Government.",
      amountOrSubsidy: "1.5% – 2% farmer premium share",
      paymentFrequency: "Per Crop Season (Kharif / Rabi)",
    },
    eligibility: {
      targetBeneficiaries: [
        "All loanee and non-loanee farmers cultivating notified crops in notified insurance areas",
        "Tenant farmers and sharecroppers with valid cultivation certificates where notified by state",
      ],
      landholdingRequirement:
        "Cultivated land record or state-recognized tenancy cultivation certificate.",
      locationState: "Participating Indian States / UTs (verify active season state notification on portal)",
      incomeOrExclusions: [
        "Crops not notified by the concerned state government for the insurance unit are excluded",
        "Losses due to preventable hazards, war, or post-cutoff applications are excluded",
      ],
      otherConditions: [
        "Enrollment must be completed before official Kharif / Rabi seasonal cut-off dates",
        "Localized calamity damage must be reported within 72 hours via PMFBY App or helpline 14447",
      ],
    },
    documents: [
      { name: "Aadhaar Card", mandatory: true, description: "Farmer identity verification" },
      { name: "Land Record / Sowing Declaration", mandatory: true, description: "Pattadar passbook or sowing declaration certificate" },
      { name: "Bank Account Details", mandatory: true, description: "For direct insurance claim payout" },
    ],
    importantDates: {
      applicationDeadline: "Seasonal state-notified cut-offs (Verify active season on pmfby.gov.in)",
      schemePeriod: "Kharif & Rabi seasonal windows",
      isOngoing: true,
      details: "Enrollment windows vary by state and season notifications on the National Crop Insurance Portal.",
    },
    howToApply: {
      summary:
        "Apply online on the National Crop Insurance Portal (pmfby.gov.in), via lending banks, or authorized Common Service Centres (CSCs).",
      steps: [
        "Open pmfby.gov.in and select 'Farmer Corner' -> 'Apply for Crop Insurance'.",
        "Check state & district active notified crops for the current season.",
        "Enter land survey, crop, bank details, and pay the subsidized farmer premium share.",
        "Download policy receipt with acknowledgement number.",
      ],
      portalName: "National Crop Insurance Portal (PMFBY)",
      officialPortalUrl: "https://pmfby.gov.in/",
      note: "Always verify whether your district and crop are notified in the active season on pmfby.gov.in.",
    },
    officialWebsite: "https://pmfby.gov.in/",
    officialApplicationUrl: "https://pmfby.gov.in/",
    helpline: {
      number: "14447",
      label: "PMFBY National Crop Insurance Helpline",
      hours: "24x7",
    },
    source: {
      name: "PMFBY Official National Portal",
      url: "https://pmfby.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Central", "Active", "Crop Insurance", "PMFBY"],
    localizedTe: {
      name: "ప్రధానమంత్రి ఫసల్ బీమా యోజన (PMFBY)",
      shortName: "ఫసల్ బీమా (PMFBY)",
      ministry: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
      department: "వ్యవసాయ మరియు రైతు సంక్షేమ శాఖ",
      shortDescription:
        "ప్రకృతి వైపరీత్యాలు, చీడపీడలు మరియు ప్రతికూల వాతావరణం వల్ల జరిగే పంట నష్టాలకు అతి తక్కువ ప్రీమియంతో ఆర్థిక రక్షణ కల్పించే పంట బీమా పథకం.",
      detailedObjectives: [
        "అనూహ్య ప్రకృతి విపత్తుల వల్ల పంట నష్టపోయిన రైతులకు ఆర్థిక రక్షణ కల్పించడం.",
        "రైతుల ఆదాయాన్ని స్థిరీకరించి ఆధునిక వ్యవసాయ పద్ధతులను ప్రోత్సహించడం.",
      ],
      benefitHeadline: "రైతులకు తక్కువ ప్రీమియంతో సమగ్ర పంట బీమా రక్షణ",
      benefitDescription:
        "రైతు చెల్లించే గరిష్ట ప్రీమియం ఖరీఫ్ పంటలకు 2%, రబీ పంటలకు 1.5% మరియు వాణిజ్య/ఉద్యాన పంటలకు 5% మాత్రమే; మిగిలిన మొత్తాన్ని కేంద్ర, రాష్ట్ర ప్రభుత్వాలు భరిస్తాయి.",
      amountOrSubsidy: "1.5% – 2% రైతు ప్రీమియం",
      paymentFrequency: "ప్రతి పంట సీజన్ (ఖరీఫ్ / రబీ)",
      targetBeneficiaries: [
        "నోటిఫైడ్ ప్రాంతాల్లో నోటిఫైడ్ పంటలు సాగు చేసే రుణదాత మరియు రుణేతర రైతులు",
        "చెల్లుబాటు అయ్యే సాగు పత్రాలు కలిగిన కౌలు రైతులు",
      ],
      landholdingRequirement: "పట్టాదారు పాస్‌బుక్ లేదా పంట సాగు ధృవీకరణ పత్రం.",
      locationState: "పాల్గొనే రాష్ట్రాలు (ప్రస్తుత సీజన్ నోటిఫికేషన్‌ను పోర్టల్‌లో చూడండి)",
      incomeOrExclusions: [
        "రాష్ట్ర ప్రభుత్వం నోటిఫై చేయని పంటలకు బీమా వర్తించదు",
        "గడువు తేదీ తర్వాత చేసిన దరఖాస్తులు అనుమతించబడవు",
      ],
      otherConditions: [
        "పంట నష్టం జరిగితే 72 గంటలలోపు PMFBY యాప్ లేదా 14447 కు తెలియజేయాలి",
      ],
      documents: [
        { name: "ఆధార్ కార్డు", mandatory: true, description: "గుర్తింపు పత్రం" },
        { name: "భూ రికార్డు / పంట సాగు పత్రం", mandatory: true, description: "పట్టాదారు పాస్‌బుక్ లేదా సాగు ధృవీకరణ" },
        { name: "బ్యాంకు ఖాతా వివరాలు", mandatory: true, description: "బీమా క్లెయిమ్ జమ కోసం" },
      ],
      applicationDeadline: "సీజన్ ప్రకారం రాష్ట్ర ప్రభుత్వ గడువు తేదీలు",
      schemePeriod: "ఖరీఫ్ & రబీ సీజన్లు",
      howToApplySummary:
        "రైతులు pmfby.gov.in పోర్టల్, బ్యాంకు శాఖలు లేదా CSC కేంద్రాల ద్వారా దరఖాస్తు చేసుకోవచ్చు.",
      howToApplySteps: [
        "pmfby.gov.in లో 'Farmer Corner' తెరవండి.",
        "మీ రాష్ట్రం, జిల్లా మరియు నోటిఫై చేసిన పంటను సరిచూసుకోండి.",
        "భూమి మరియు బ్యాంకు వివరాలు నమోదు చేసి రైతు వాటా ప్రీమియం చెల్లించండి.",
      ],
      howToApplyNote: "ప్రస్తుత సీజన్ నోటిఫికేషన్ వివరాలను అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.",
    },
  },
  {
    id: "pmksy",
    name: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY) – Per Drop More Crop",
    shortName: "PMKSY (Micro-Irrigation)",
    shortDescription:
      "Micro-irrigation capital subsidy program promoting drip and sprinkler irrigation equipment to save water and raise farm productivity.",
    detailedObjectives: [
      "Improve farm-level water-use efficiency ('More Crop Per Drop') via precision drip and sprinkler systems.",
      "Reduce water wastage, energy usage, and fertilizer leaching across horticulture and arable crops.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare / Ministry of Jal Shakti",
    department: "Department of Agriculture & Farmers Welfare",
    stateName: "Participating States (via State Micro Irrigation portals)",
    status: "active",
    categories: ["Micro-Irrigation", "Subsidy", "Water Conservation"],
    crops: ["Horticulture", "Vegetables", "Cotton", "Sugarcane", "Chilli", "All Crops"],
    benefit: {
      headline: "55% central norm subsidy (plus state top-ups for small farmers)",
      description:
        "Financial assistance under central norms: 55% of indicative cost for small and marginal farmers and 45% for other farmers on BIS-approved drip and sprinkler systems, with additional state top-ups where applicable.",
      amountOrSubsidy: "45% – 55%+ capital subsidy",
      paymentFrequency: "One-time capital subsidy per sanctioned installation",
    },
    eligibility: {
      targetBeneficiaries: [
        "Farmers owning cultivable land with an assured functional irrigation water source",
        "Priority bands for small, marginal, SC/ST, and women farmers",
      ],
      landholdingRequirement: "Cultivable landholding (subject to state ceiling up to 5 hectares).",
      locationState: "All Participating Indian States",
      incomeOrExclusions: [
        "Plots without an active water source (borewell/open well/farm pond)",
        "Plots that availed micro-irrigation subsidy within the state lock-in period",
      ],
      otherConditions: [
        "Micro-irrigation kits must be sourced from approved BIS-certified manufacturers",
      ],
    },
    documents: [
      { name: "Aadhaar Card", mandatory: true, description: "Identity proof" },
      { name: "Pattadar Passbook / Land Record", mandatory: true, description: "Proof of land title" },
      { name: "Water Source Proof & Bank Passbook", mandatory: true, description: "Borewell/well & DBT bank details" },
    ],
    importantDates: {
      applicationDeadline: "Subject to annual district budget allocations",
      schemePeriod: "Annual financial year targets",
      isOngoing: true,
      details: "Processed through respective State Micro Irrigation / Horticulture portals.",
    },
    howToApply: {
      summary:
        "Apply through your State Micro Irrigation Project / Horticulture office or reference pmksy.gov.in.",
      steps: [
        "Consult your District Horticulture / Agriculture Officer or State Micro Irrigation portal.",
        "Submit passbook, Aadhaar, and water source details for hydraulic survey.",
        "Choose a BIS-approved vendor after receiving departmental sanction.",
      ],
      portalName: "PMKSY Official Portal",
      officialPortalUrl: "https://pmksy.gov.in/",
    },
    officialWebsite: "https://pmksy.gov.in/",
    officialApplicationUrl: "https://pmksy.gov.in/",
    helpline: {
      number: "1800-180-1551",
      label: "Kisan Call Centre / State Horticulture Helpdesk",
      hours: "6:00 AM - 10:00 PM",
    },
    source: {
      name: "PMKSY Official Portal",
      url: "https://pmksy.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Central", "Active", "Drip Irrigation", "Sprinkler", "PMKSY"],
    localizedTe: {
      name: "ప్రధానమంత్రి కృషి సించాయీ యోజన (PMKSY) – సూక్ష్మ నీటిపారుదల",
      shortName: "పీఎంకేఎస్‌వై (బిందు సేద్యం)",
      ministry: "వ్యవసాయ మరియు జలశక్తి మంత్రిత్వ శాఖలు, భారత ప్రభుత్వం",
      department: "వ్యవసాయ మరియు రైతు సంక్షేమ శాఖ",
      shortDescription:
        "నీటి వినియోగ సామర్థ్యాన్ని పెంచడానికి బిందు సేద్యం (డ్రిప్) మరియు తుంపర (స్ప్రింక్లర్) పరికరాలపై సబ్సిడీ అందించే పథకం.",
      detailedObjectives: [
        "తక్కువ నీటితో అధిక దిగుబడి సాధించేలా డ్రిప్ మరియు స్ప్రింక్లర్ పద్ధతులను ప్రోత్సహించడం.",
        "నీరు మరియు ఎరువుల వృధాను అరికట్టడం.",
      ],
      benefitHeadline: "డ్రిప్ మరియు స్ప్రింక్లర్ వ్యవస్థలపై 45%–55%+ సబ్సిడీ",
      benefitDescription:
        "కేంద్ర నిబంధనల ప్రకారం చిన్న, సన్నకారు రైతులకు 55% మరియు ఇతర రైతులకు 45% ఆర్థిక సాయం (రాష్ట్ర అదనపు సబ్సిడీలతో కలిపి).",
      amountOrSubsidy: "45% – 55%+ సబ్సిడీ",
      paymentFrequency: "పరికరాల స్థాపనకు ఒకసారి సబ్సిడీ",
      targetBeneficiaries: [
        "సాగు భూమి మరియు నీటి వనరు (బోరు/బావి) కలిగిన రైతులు",
      ],
      landholdingRequirement: "సాగుకు యోగ్యమైన భూమి (గరిష్టంగా 5 హెక్టార్ల వరకు రాష్ట్ర నిబంధనల ప్రకారం).",
      locationState: "పాల్గొనే అన్ని రాష్ట్రాలు",
      incomeOrExclusions: [
        "నీటి వనరు లేని భూములు అనర్హులు",
        "గత 7-10 ఏళ్లలో ఇదే సబ్సిడీ పొందిన భూములు",
      ],
      otherConditions: ["BIS ధృవీకరించిన సంస్థల నుండి పరికరాలు పొందాలి"],
      documents: [
        { name: "ఆధార్ కార్డు", mandatory: true },
        { name: "పట్టాదారు పాస్‌బుక్", mandatory: true },
        { name: "నీటి వనరు మరియు బ్యాంకు వివరాలు", mandatory: true },
      ],
      applicationDeadline: "జిల్లా వార్షిక లక్ష్యాలకు అనుగుణంగా",
      schemePeriod: "వార్షిక కేటాయింపులు",
      howToApplySummary:
        "రాష్ట్ర సూక్ష్మ నీటిపారుదల పోర్టల్ లేదా జిల్లా ఉద్యాన/వ్యవసాయ శాఖ కార్యాలయం ద్వారా దరఖాస్తు చేసుకోవాలి.",
      howToApplySteps: [
        "రాష్ట్ర సూక్ష్మ నీటిపారుదల / ఉద్యాన శాఖ కార్యాలయాన్ని సంప్రదించండి.",
        "పాస్‌బుక్, ఆధార్ మరియు నీటి వనరు వివరాలను సమర్పించండి.",
        "అధికారిక అనుమతి తర్వాత ఆమోదిత కంపెనీ ద్వారా డ్రిప్/స్ప్రింక్లర్ ఏర్పాటు చేసుకోండి.",
      ],
    },
  },
  {
    id: "kcc",
    name: "Kisan Credit Card (KCC) Scheme",
    shortName: "Kisan Credit Card",
    shortDescription:
      "Single-window institutional agricultural credit facility helping farmers meet crop cultivation, post-harvest, and allied sector working capital needs at concessional interest rates.",
    detailedObjectives: [
      "Provide adequate, timely, hassle-free short-term and term agricultural credit from scheduled banks and cooperative societies.",
      "Protect farmers from informal money-lenders through interest subvention and prompt repayment incentives.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare / Ministry of Finance / NABARD",
    department: "Implemented via Commercial, RRB, and Cooperative Banks",
    stateName: "All India",
    status: "active",
    categories: ["Agricultural Credit", "Interest Subvention", "Working Capital"],
    crops: ["All Crops", "Dairy", "Fisheries", "Animal Husbandry"],
    benefit: {
      headline: "Concessional crop credit (effective 4% p.a. on prompt repayment)",
      description:
        "Short-term crop loans up to ₹3 lakh carry a benchmark 7% interest rate under the Modified Interest Subvention Scheme, with an additional 3% prompt repayment incentive lowering the effective rate to 4% per annum (collateral-free limits apply as per RBI guidelines).",
      amountOrSubsidy: "4% effective interest (up to ₹3L)",
      paymentFrequency: "Revolving annual cash credit limit",
    },
    eligibility: {
      targetBeneficiaries: [
        "Owner cultivators, tenant farmers, oral lessees, and sharecroppers",
        "SHGs or Joint Liability Groups (JLGs) of farmers, plus dairy/fisheries farmers",
      ],
      landholdingRequirement: "Verified cultivation / tenancy or allied activity proof.",
      locationState: "All India",
      incomeOrExclusions: [
        "Defaulters on existing institutional loans are subject to bank credit appraisal norms",
      ],
      otherConditions: [
        "Sanction limit depends on bank scale of finance for crops grown and land area",
      ],
    },
    documents: [
      { name: "KYC (Aadhaar & PAN / Voter ID)", mandatory: true },
      { name: "Land Record / Tenancy Agreement", mandatory: true },
      { name: "Passport Photograph & Application Form", mandatory: true },
    ],
    importantDates: {
      applicationDeadline: "Continuous enrollment at banks and PM-KISAN saturation camps",
      schemePeriod: "5-year revolving card validity (annual renewal)",
      isOngoing: true,
      details: "Apply at nearest rural/commercial bank branch or via myScheme / JanSamarth links.",
    },
    howToApply: {
      summary:
        "Visit your nearest commercial bank, Regional Rural Bank (RRB), PACS/cooperative bank branch, or submit via myScheme / JanSamarth portals.",
      steps: [
        "Check eligibility and bank requirements on myscheme.gov.in/schemes/kcc.",
        "Visit the nearest bank branch holding your savings/PM-KISAN account with KYC & land records.",
        "Complete bank appraisal to receive your Kisan Credit Card and RuPay debit card.",
      ],
      portalName: "myScheme Official Portal (KCC)",
      officialPortalUrl: "https://www.myscheme.gov.in/schemes/kcc",
    },
    officialWebsite: "https://www.myscheme.gov.in/schemes/kcc",
    officialApplicationUrl: "https://www.myscheme.gov.in/schemes/kcc",
    helpline: {
      number: "1800-180-1551",
      label: "Kisan Call Centre / Respective Bank Branch Helpdesk",
      hours: "6:00 AM - 10:00 PM",
    },
    source: {
      name: "myScheme Official Government Portal",
      url: "https://www.myscheme.gov.in/schemes/kcc",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Central", "Active", "Crop Loan", "KCC", "Credit"],
    localizedTe: {
      name: "కిసాన్ క్రెడిట్ కార్డ్ (KCC) పథకం",
      shortName: "కిసాన్ క్రెడిట్ కార్డ్",
      ministry: "వ్యవసాయ & ఆర్థిక మంత్రిత్వ శాఖలు / నాబార్డ్",
      department: "వాణిజ్య, గ్రామీణ మరియు సహకార బ్యాంకుల ద్వారా అమలు",
      shortDescription:
        "పంటల సాగు, పంట కోత అనంతర అవసరాలు మరియు అనుబంధ రంగాల కోసం రైతులకు తక్కువ వడ్డీకి సులభంగా వ్యవసాయ రుణాలు అందించే పథకం.",
      detailedObjectives: [
        "బ్యాంకుల ద్వారా సకాలంలో, సరసమైన వడ్డీకి వ్యవసాయ పెట్టుబడి రుణాలు అందించడం.",
        "వడ్డీ రాయితీ ద్వారా ప్రైవేటు వడ్డీ వ్యాపారుల నుండి రైతులను రక్షించడం.",
      ],
      benefitHeadline: "సకాలంలో చెల్లించే రైతులకు ఏడాదికి 4% వడ్డీ రేటుతో పంట రుణాలు",
      benefitDescription:
        "₹3 లక్షల వరకు స్వల్పకాలిక పంట రుణాలపై 7% వడ్డీ, మరియు గడువులోపు చెల్లిస్తే అదనపు 3% ప్రోత్సాహక రాయితీతో కేవలం 4% వడ్డీ వర్తిస్తుంది.",
      amountOrSubsidy: "4% వడ్డీ రేటు (₹3 లక్షల వరకు)",
      paymentFrequency: "వార్షిక రివాల్వింగ్ క్రెడిట్ పరిమితి",
      targetBeneficiaries: [
        "భూయజమాని రైతులు, కౌలు రైతులు, వాటా సాగుదారులు మరియు పాడి/మత్స్య రైతులు",
      ],
      landholdingRequirement: "సాగు భూమి రికార్డు లేదా చెల్లుబాటు అయ్యే కౌలు ధృవీకరణ.",
      locationState: "భారతదేశం అంతటా",
      incomeOrExclusions: ["పాత బ్యాంకు రుణాల బకాయిదారులు బ్యాంకు నిబంధనలకు లోబడి ఉంటారు"],
      otherConditions: ["పంట విస్తీర్ణం మరియు స్కేల్ ఆఫ్ ఫైనాన్స్ ఆధారంగా రుణ పరిమితి నిర్ణయించబడుతుంది"],
      documents: [
        { name: "ఆధార్ మరియు పాన్/ఓటర్ ఐడి", mandatory: true },
        { name: "పట్టాదారు పాస్‌బుక్ / కౌలు పత్రం", mandatory: true },
        { name: "బ్యాంకు దరఖాస్తు & ఫోటో", mandatory: true },
      ],
      applicationDeadline: "బ్యాంకు శాఖల్లో నిరంతరం అందుబాటులో ఉంది",
      schemePeriod: "5 సంవత్సరాల కార్డు చెల్లుబాటు",
      howToApplySummary:
        "మీ సమీప గ్రామీణ/వాణిజ్య/సహకార బ్యాంకు శాఖను సంప్రదించి లేదా myscheme.gov.in ద్వారా వివరాలు చూసి దరఖాస్తు చేసుకోవచ్చు.",
      howToApplySteps: [
        "myscheme.gov.in/schemes/kcc లో అర్హత వివరాలు చూడండి.",
        "KYC మరియు భూ రికార్డులతో మీ బ్యాంకు శాఖను సంప్రదించండి.",
      ],
    },
  },
  {
    id: "pm-kmy",
    name: "Pradhan Mantri Kisan Maandhan Yojana (PM-KMY)",
    shortName: "PM-KMY Pension",
    shortDescription:
      "Voluntary pension scheme guaranteeing ₹3,000 monthly old-age pension after age 60 for small and marginal farmers.",
    detailedObjectives: [
      "Provide assured monthly social-security income for small and marginal farmers in old age.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare, Government of India",
    department: "Department of Agriculture & Farmers Welfare (with LIC)",
    stateName: "All India",
    status: "active",
    categories: ["Pension", "Social Security"],
    crops: ["All Crops"],
    benefit: {
      headline: "₹3,000 monthly guaranteed pension after age 60",
      description:
        "Monthly contribution of ₹55 to ₹200 based on entry age (18–40), matched equally by the Central Government.",
      amountOrSubsidy: "₹3,000 / month after 60",
      paymentFrequency: "Monthly lifelong pension",
    },
    eligibility: {
      targetBeneficiaries: [
        "Small and marginal farmers aged 18–40 years owning cultivable land up to 2 hectares",
      ],
      landholdingRequirement: "Up to 2 hectares (5 acres) cultivable land.",
      locationState: "All India",
      incomeOrExclusions: [
        "Beneficiaries under NPS, ESIC, EPFO or income tax payees are excluded",
      ],
      otherConditions: ["Savings bank account with auto-debit mandate required"],
    },
    documents: [
      { name: "Aadhaar Card", mandatory: true },
      { name: "Savings Bank Passbook", mandatory: true },
      { name: "Land Ownership Record", mandatory: true },
    ],
    importantDates: {
      applicationDeadline: "Continuous enrollment",
      schemePeriod: "Lifelong pension after age 60",
      isOngoing: true,
    },
    howToApply: {
      summary: "Enroll at maandhan.in or any Common Service Centre (CSC).",
      steps: [
        "Visit maandhan.in or nearest CSC with Aadhaar and bank passbook.",
        "Complete Aadhaar KYC and setup monthly contribution mandate.",
      ],
      portalName: "Maandhan Official Portal",
      officialPortalUrl: "https://maandhan.in/",
    },
    officialWebsite: "https://maandhan.in/",
    officialApplicationUrl: "https://maandhan.in/",
    helpline: {
      number: "1800-267-6888",
      label: "Maandhan National Helpline",
      hours: "24x7",
    },
    source: {
      name: "Maandhan Portal",
      url: "https://maandhan.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Central", "Active", "Pension"],
    localizedTe: {
      name: "ప్రధానమంత్రి కిసాన్ మాన్‌ధన్ యోజన (PM-KMY)",
      shortName: "కిసాన్ పెన్షన్",
      ministry: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
      department: "వ్యవసాయ శాఖ & LIC",
      shortDescription:
        "చిన్న, సన్నకారు రైతులకు 60 ఏళ్లు నిండిన తర్వాత నెలకు ₹3,000 హామీ పెన్షన్ అందించే వృద్ధాప్య భద్రతా పథకం.",
      detailedObjectives: [
        "వృద్ధాప్యంలో చిన్న, సన్నకారు రైతులకు స్థిరమైన నెలవారీ ఆదాయం కల్పించడం.",
      ],
      benefitHeadline: "60 ఏళ్ల తర్వాత నెలకు ₹3,000 పెన్షన్",
      benefitDescription:
        "18-40 ఏళ్ల వయసులో నెలకు ₹55 నుండి ₹200 చందా చెల్లిస్తే కేంద్ర ప్రభుత్వం సమాన వాటా కలుపుతుంది.",
      amountOrSubsidy: "నెలకు ₹3,000 పెన్షన్",
      paymentFrequency: "నెలవారీ పెన్షన్",
      targetBeneficiaries: ["2 హెక్టార్ల వరకు భూమి గల 18-40 ఏళ్ల రైతులు"],
      landholdingRequirement: "2 హెక్టార్ల (5 ఎకరాల) వరకు సాగు భూమి.",
      locationState: "భారతదేశం అంతటా",
      incomeOrExclusions: ["NPS, EPFO, ESIC సభ్యులు మరియు ఆదాయపు పన్ను చెల్లింపుదారులు అనర్హులు"],
      otherConditions: ["ఆటో-డెబిట్ సదుపాయం గల బ్యాంకు ఖాతా అవసరం"],
      documents: [
        { name: "ఆధార్ కార్డు", mandatory: true },
        { name: "బ్యాంకు పాస్‌బుక్", mandatory: true },
        { name: "భూమి పత్రాలు", mandatory: true },
      ],
      applicationDeadline: "నిరంతరం నమోదు చేసుకోవచ్చు",
      schemePeriod: "60 ఏళ్ల తర్వాత జీవితకాల పెన్షన్",
      howToApplySummary: "maandhan.in లేదా సమీప CSC కేంద్రంలో నమోదు చేసుకోవచ్చు.",
      howToApplySteps: [
        "maandhan.in లేదా CSC కేంద్రాన్ని సందర్శించండి.",
        "ఆధార్ & బ్యాంకు వివరాలతో నమోదు పూర్తి చేయండి.",
      ],
    },
  },
  {
    id: "rythu-bandhu",
    name: "Rythu Bandhu Scheme (Legacy / Restructured)",
    shortName: "Rythu Bandhu (Legacy)",
    shortDescription:
      "Previous Telangana agricultural investment support scheme (₹10,000/acre/year) that has been restructured and succeeded by the Telangana Rythu Bharosa Scheme.",
    statusNote:
      "Closed / Transitioned: Replaced by Telangana Rythu Bharosa (₹12,000/acre/year). Refer to Rythu Bharosa for current investment support.",
    detailedObjectives: [
      "Historical investment support scheme previously providing ₹5,000 per acre per season prior to transition into Rythu Bharosa guidelines.",
    ],
    governmentLevel: "state",
    ministry: "Department of Agriculture, Government of Telangana",
    department: "Agriculture & Co-operation Department",
    stateName: "Telangana",
    status: "closed",
    categories: ["Input Subsidy", "Legacy State Scheme"],
    crops: ["All Crops"],
    benefit: {
      headline: "Legacy ₹10,000/acre/year (Superseded by Rythu Bharosa ₹12,000/acre)",
      description:
        "Former scheme rate was ₹5,000 per acre per season; now superseded by Rythu Bharosa guidelines.",
      amountOrSubsidy: "Transitioned to Rythu Bharosa",
      paymentFrequency: "No longer accepting new enrollments under legacy rate",
    },
    eligibility: {
      targetBeneficiaries: [
        "Historical beneficiaries have been transitioned to Rythu Bharosa verification norms",
      ],
      landholdingRequirement: "Verify active cultivability under Rythu Bharosa guidelines.",
      locationState: "Telangana",
      incomeOrExclusions: [
        "Closed as a standalone scheme rate; active support follows Rythu Bharosa policy",
      ],
      otherConditions: ["Check Telangana Rythu Bharosa portal for active updates"],
    },
    documents: [
      { name: "e-Pattadar Passbook", mandatory: true, description: "For transitioning records" },
    ],
    importantDates: {
      applicationDeadline: "Closed — Replaced by Rythu Bharosa",
      schemePeriod: "2018 – Transitioned to Rythu Bharosa",
      isOngoing: false,
      details: "Farmers should consult the Telangana Rythu Bharosa portal for active benefits.",
    },
    howToApply: {
      summary:
        "No new applications are accepted under Rythu Bandhu; refer to Telangana Rythu Bharosa.",
      steps: [
        "Review the active 'Telangana Rythu Bharosa Scheme' listing for current terms.",
        "Visit agri.telangana.gov.in or rythubharosa.telangana.gov.in for official circulars.",
      ],
      portalName: "Telangana Agriculture Department Portal",
      officialPortalUrl: "https://agri.telangana.gov.in/",
    },
    officialWebsite: "https://agri.telangana.gov.in/",
    officialApplicationUrl: "https://agri.telangana.gov.in/",
    helpline: {
      number: "040-23383520",
      label: "Telangana Agriculture Commissionerate",
      hours: "10:00 AM - 5:30 PM on working days",
    },
    source: {
      name: "Government of Telangana Official Directives",
      url: "https://agri.telangana.gov.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "December 2026",
    tags: ["Telangana", "State", "Closed", "Legacy"],
    localizedTe: {
      name: "రైతు బంధు పథకం (గత పథకం / పునర్వ్యవస్థీకరించబడింది)",
      shortName: "రైతు బంధు (ముగిసింది)",
      ministry: "వ్యవసాయ శాఖ, తెలంగాణ ప్రభుత్వం",
      department: "వ్యవసాయ మరియు సహకార శాఖ",
      shortDescription:
        "గతంలో ఎకరాకు ఏటా ₹10,000 అందించిన తెలంగాణ పెట్టుబడి సాయం పథకం; ప్రస్తుతం దీని స్థానంలో రైతు భరోసా పథకం అమలవుతోంది.",
      statusNote:
        "ముగిసింది / మార్పు చెందింది: దీని స్థానంలో తెలంగాణ రైతు భరోసా (ఎకరాకు ₹12,000/సంవత్సరం) అమల్లో ఉంది.",
      detailedObjectives: [
        "గతంలో సీజన్‌కు ఎకరాకు ₹5,000 అందించిన పథకం; ప్రస్తుతం రైతు భరోసా మార్గదర్శకాల ప్రకారం కొనసాగుతోంది.",
      ],
      benefitHeadline: "గతంలో ఎకరాకు ₹10,000 (ప్రస్తుతం రైతు భరోసా ₹12,000)",
      benefitDescription:
        "గత పథకం స్థానంలో ప్రస్తుతం రైతు భరోసా పథకం కింద సహాయం అందించబడుతోంది.",
      amountOrSubsidy: "రైతు భరోసాకు మార్చబడింది",
      paymentFrequency: "పాత దరఖాస్తులు నిలిపివేయబడ్డాయి",
      targetBeneficiaries: ["పాత లబ్ధిదారులు రైతు భరోసా నిబంధనల కింద సమీక్షించబడతారు"],
      landholdingRequirement: "రైతు భరోసా నిబంధనల ప్రకారం సాగు భూమి ధృవీకరణ అవసరం.",
      locationState: "తెలంగాణ",
      incomeOrExclusions: ["పాత పథకం రేటు నిలిపివేయబడింది"],
      otherConditions: ["తాజా వివరాలకు రైతు భరోసా పోర్టల్ చూడండి"],
      documents: [{ name: "ఈ-పట్టాదారు పాస్‌బుక్", mandatory: true }],
      applicationDeadline: "ముగిసింది — రైతు భరోసా ద్వారా భర్తీ చేయబడింది",
      schemePeriod: "2018 – రైతు భరోసాగా మార్చబడింది",
      howToApplySummary: "ఈ పథకం కింద కొత్త దరఖాస్తులు లేవు; రైతు భరోసా పథకాన్ని చూడండి.",
      howToApplySteps: [
        "ప్రస్తుత ప్రయోజనాల కోసం 'తెలంగాణ రైతు భరోసా' పథకం వివరాలు చూడండి.",
      ],
    },
  },
  {
    id: "smam",
    name: "Sub-Mission on Agricultural Mechanization (SMAM) – State Seasonal Allocation",
    shortName: "SMAM Machinery Subsidy",
    shortDescription:
      "Farm machinery & Custom Hiring Centre subsidy program. Active 2026 Telangana district allocation dates and state-level online window status must be confirmed directly on official portals.",
    statusNote:
      "Unverified Current Window: Central framework is published on agrimachinery.nic.in, but active Telangana seasonal allocation dates and current year subsidy quota could not be independently verified — verify on official website before applying.",
    detailedObjectives: [
      "Increase reach of farm mechanization to small and marginal farmers through capital subsidies on tractors, implements, and Custom Hiring Centres.",
    ],
    governmentLevel: "central",
    ministry: "Ministry of Agriculture & Farmers Welfare, Government of India",
    department: "Mechanization & Technology Division / State Agriculture Engineering Dept",
    stateName: "Check State Portal Window",
    status: "unverified",
    categories: ["Farm Mechanization", "Equipment Subsidy"],
    crops: ["All Crops", "Paddy", "Cotton", "Maize"],
    benefit: {
      headline: "40% to 50% published central norm subsidy (verify active state quota)",
      description:
        "Published SMAM guidelines specify 40%–50% subsidy bands on approved implements; active district budget availability and cut-off dates vary by state financial year.",
      amountOrSubsidy: "Verify active state quota on portal",
      paymentFrequency: "Subject to state sanction availability",
    },
    eligibility: {
      targetBeneficiaries: [
        "Individual farmers, FPOs, and SHGs subject to state notification in current cycle",
      ],
      landholdingRequirement: "Cultivable agricultural land record in applicant's state.",
      locationState: "Verify state participation & active calendar on agrimachinery.nic.in",
      incomeOrExclusions: [
        "Current state seasonal window status is unverified; verify directly with District Agriculture Office",
      ],
      otherConditions: [
        "Confirm pre-sanction order requirement on agrimachinery.nic.in before any equipment purchase",
      ],
    },
    documents: [
      { name: "Aadhaar Card", mandatory: true },
      { name: "Pattadar Passbook", mandatory: true },
      { name: "Bank Account Passbook", mandatory: true },
    ],
    importantDates: {
      applicationDeadline: "Unverified — Check agrimachinery.nic.in or State Dept notice",
      schemePeriod: "State seasonal cycles",
      isOngoing: false,
      details:
        "Current district target opening dates are not confirmed in this directory. Verify directly on the official portal.",
    },
    howToApply: {
      summary:
        "Check current state portal availability directly on agrimachinery.nic.in or with your Mandal Agriculture Officer.",
      steps: [
        "Open agrimachinery.nic.in to check whether registrations are currently open in your state and district.",
        "Confirm eligible machinery models and subsidy ceiling with your Mandal Agriculture Office.",
      ],
      portalName: "DBT in Agriculture Mechanization Portal",
      officialPortalUrl: "https://agrimachinery.nic.in/",
      note: "Do not purchase equipment before confirming current window and obtaining official pre-sanction.",
    },
    officialWebsite: "https://agrimachinery.nic.in/",
    officialApplicationUrl: "https://agrimachinery.nic.in/",
    helpline: {
      number: "1800-180-1551",
      label: "Kisan Call Centre / District Agriculture Engineering Office",
      hours: "9:30 AM - 5:30 PM",
    },
    source: {
      name: "agrimachinery.nic.in (Pending Current State Window Verification)",
      url: "https://agrimachinery.nic.in/",
      verifiedAt: "2026-12-15",
    },
    lastVerified: "Unverified (Check Portal)",
    tags: ["Central", "Unverified", "Machinery", "SMAM"],
    localizedTe: {
      name: "వ్యవసాయ యాంత్రీకరణ సబ్-మిషన్ (SMAM) – రాష్ట్ర సీజనల్ కేటాయింపు",
      shortName: "SMAM యంత్రాల సబ్సిడీ",
      ministry: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
      department: "రాష్ట్ర వ్యవసాయ ఇంజనీరింగ్ విభాగం",
      shortDescription:
        "ట్రాక్టర్లు మరియు వ్యవసాయ యంత్రాలపై సబ్సిడీ పథకం. ప్రస్తుత సీజన్ విండో మరియు కోటా వివరాలు అధికారిక పోర్టల్‌లో ధృవీకరించాల్సి ఉంది.",
      statusNote:
        "ధృవీకరించబడని ప్రస్తుత విండో: ప్రస్తుత సంవత్సరం రాష్ట్ర సబ్సిడీ గడువు తేదీలు నిర్ధారించబడలేదు — దరఖాస్తు ముందు అధికారిక పోర్టల్‌లో సరిచూసుకోండి.",
      detailedObjectives: [
        "చిన్న, సన్నకారు రైతులకు వ్యవసాయ యంత్రాలు మరియు కస్టమ్ హైరింగ్ సెంటర్లపై రాయితీ అందించడం.",
      ],
      benefitHeadline: "40%–50% సబ్సిడీ (ప్రస్తుత రాష్ట్ర కోటాను పోర్టల్‌లో నిర్ధారించుకోండి)",
      benefitDescription:
        "కేంద్ర నిబంధనల ప్రకారం 40%–50% సబ్సిడీ ఉన్నప్పటికీ, ప్రస్తుత జిల్లా బడ్జెట్ మరియు తేదీలను అధికారిక పోర్టల్‌లో ధృవీకరించాలి.",
      amountOrSubsidy: "పోర్టల్‌లో ధృవీకరించండి",
      paymentFrequency: "ప్రభుత్వ మంజూరుకు లోబడి",
      targetBeneficiaries: ["ప్రస్తుత నోటిఫికేషన్ ప్రకారం అర్హులైన రైతులు, FPOలు"],
      landholdingRequirement: "సాగు భూమి పట్టాదారు పాస్‌బుక్.",
      locationState: "అధికారిక పోర్టల్‌లో రాష్ట్ర వివరాలను నిర్ధారించుకోండి",
      incomeOrExclusions: ["ప్రస్తుత సీజన్ దరఖాస్తు విండో ధృవీకరించబడలేదు"],
      otherConditions: ["ముందస్తు మంజూరు లేకుండా పరికరాలు కొనుగోలు చేయవద్దు"],
      documents: [
        { name: "ఆధార్ కార్డు", mandatory: true },
        { name: "పట్టాదారు పాస్‌బుక్", mandatory: true },
        { name: "బ్యాంకు పాస్‌బుక్", mandatory: true },
      ],
      applicationDeadline: "ధృవీకరించబడలేదు — అధికారిక పోర్టల్‌ను చూడండి",
      schemePeriod: "రాష్ట్ర సీజనల్ విండోలు",
      howToApplySummary: "agrimachinery.nic.in లేదా మండల వ్యవసాయ అధికారి వద్ద ప్రస్తుత స్థితిని నిర్ధారించుకోండి.",
      howToApplySteps: [
        "agrimachinery.nic.in తెరిచి మీ జిల్లాలో రిజిస్ట్రేషన్ తెరిచి ఉందో లేదో తనిఖీ చేయండి.",
      ],
    },
  },
];

export const governmentSchemesService = {
  /**
   * Retrieves government schemes with optional status/level filtering and keyword search
   */
  getSchemes: async (filters?: {
    filter?: SchemeFilterType;
    search?: string;
  }): Promise<GovernmentScheme[]> => {
    let result = [...VERIFIED_GOVERNMENT_SCHEMES];

    if (filters?.filter && filters.filter !== "all") {
      switch (filters.filter) {
        case "active":
          result = result.filter((s) => s.status === "active");
          break;
        case "closed":
          result = result.filter((s) => s.status === "closed");
          break;
        case "unverified":
          result = result.filter((s) => s.status === "unverified");
          break;
        case "central":
          result = result.filter((s) => s.governmentLevel === "central");
          break;
        case "state":
          result = result.filter((s) => s.governmentLevel === "state");
          break;
        default:
          break;
      }
    }

    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      result = result.filter((s) => {
        const te = s.localizedTe;
        const inName =
          s.name.toLowerCase().includes(q) ||
          (s.shortName?.toLowerCase().includes(q) ?? false) ||
          (te?.name.toLowerCase().includes(q) ?? false);
        const inMinistry =
          s.ministry.toLowerCase().includes(q) ||
          (s.department?.toLowerCase().includes(q) ?? false) ||
          (te?.ministry.toLowerCase().includes(q) ?? false);
        const inDescription =
          s.shortDescription.toLowerCase().includes(q) ||
          (te?.shortDescription.toLowerCase().includes(q) ?? false);
        const inCrops = s.crops.some((c) => c.toLowerCase().includes(q));
        const inCategories = s.categories.some((cat) => cat.toLowerCase().includes(q));
        const inLevel = s.governmentLevel.toLowerCase().includes(q);
        const inState = s.stateName ? s.stateName.toLowerCase().includes(q) : false;
        const inTags = s.tags.some((tag) => tag.toLowerCase().includes(q));
        return (
          inName ||
          inMinistry ||
          inDescription ||
          inCrops ||
          inCategories ||
          inLevel ||
          inState ||
          inTags
        );
      });
    }

    return result;
  },

  /**
   * Retrieves a single scheme by its unique ID
   */
  getSchemeById: async (id: string): Promise<GovernmentScheme | undefined> => {
    return VERIFIED_GOVERNMENT_SCHEMES.find((s) => s.id === id);
  },
};

export default governmentSchemesService;
