// js/data/properties.js — Central property dataset for NaijaHomes
// ------------------------------------------------------------------
// SAMPLE DATA - ALL RECORDS ARE SYNTHETIC DEMONSTRATIONS ONLY.
// Do NOT treat any listing, price, agent, address, availability or verification
// detail here as factual or as evidence of a real property.
// Prices are in NGN. Exchange rates in currency.js are DEMO rates, not live market rates.
// ------------------------------------------------------------------
// Architecture: Dataset is SEPARATE from search engine (js/utils/search.js)
// and finance (js/utils/finance.js). Pages import data, they do not define it.
//
// Backward compatibility: Legacy fields kept for existing pages:
//  - utilities {power, water, internet} mirrors electricity / water / internet
//  - charges {service, caution} mirrors the matching entries in chargesBreakdown
//  - verification {status, checked} + verificationStatus alias
//  - frequency + rentalFrequency
// Fields include city, category, toilets, electricity, water, security,
// parking, internet, verificationStatus, availabilityStatus, chargesBreakdown,
// agent, listingDate, monthlyPaymentOffered, isSampleData
//
// Add real listings only through a backend/API after validating and sourcing the
// data. Do not copy synthetic records into production or imply verification.
// For new sample coverage, update STATE_DEMO_SEEDS and keep the data tests green.

const EXISTING_SAMPLE_PROPERTIES = [
  {
    "id": "PROP001",
    "slug": "lekki-phase-1-3bed-terrace",
    "title": "Elegant 3-Bed Terrace in Lekki Phase 1",
    "description": "Bright, well-finished terrace in Lekki Phase 1 with fitted kitchen, family lounge, all rooms en-suite and private compound. Walk to Admiralty Way restaurants.",
    "state": "Lagos",
    "lga": "Eti-Osa",
    "city": "Lekki",
    "neighbourhood": "Lekki Phase 1",
    "address": "Admiralty Way, Lekki Phase 1, Lagos",
    "lat": 6.4481,
    "lng": 3.4725,
    "type": "Terrace Duplex",
    "category": "rent",
    "price": 6500000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 4,
    "toilets": 4,
    "size": "220 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "24/7 Power",
      "Gated Compound",
      "CCTV",
      "POP Ceiling",
      "Parking for 3",
      "Water Treatment",
      "Prepaid Meter"
    ],
    "electricity": "24/7 Power + Inverter Backup",
    "water": "Treated Borehole + Overhead Tank",
    "security": "Gated + 24/7 Security + CCTV",
    "parking": "Parking for 3",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-10-18",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 250000,
      "caution": 650000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 250000,
        "refundable": false,
        "note": "Annual estate service"
      },
      {
        "label": "Agency Fee",
        "amount": 650000,
        "refundable": false,
        "note": "One-off agency fee for this listing"
      },
      {
        "label": "Legal Fee",
        "amount": 325000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 650000,
        "refundable": true,
        "note": "Refundable if no damage at move-out"
      }
    ],
    "agent": {
      "name": "Adaeze Okafor",
      "agency": "Lekki Prime Homes",
      "phone": "+234 803 123 4567",
      "email": "adaeze@lekkiprime.example.ng",
      "verified": true,
      "listingsCount": 24
    },
    "listingDate": "2026-10-18",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Inverter Backup",
      "water": "Treated Borehole + Overhead Tank",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP002",
    "slug": "ikoyi-4bed-penthouse",
    "title": "Luxury 4-Bed Penthouse in Ikoyi",
    "description": "Top-floor penthouse with panoramic lagoon views, private terrace, smart home controls, swimming pool and gym in Ikoyi.",
    "state": "Lagos",
    "lga": "Eti-Osa",
    "city": "Ikoyi",
    "neighbourhood": "Ikoyi",
    "address": "Bourdillon Road, Ikoyi, Lagos",
    "lat": 6.4531,
    "lng": 3.4268,
    "type": "Penthouse",
    "category": "rent",
    "price": 18000000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 5,
    "toilets": 5,
    "size": "380 sqm",
    "furnishing": "Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Swimming Pool",
      "Gym",
      "Smart Home",
      "Private Terrace",
      "Elevator",
      "Concierge",
      "Fitted Kitchen",
      "24/7 Power"
    ],
    "electricity": "24/7 Power + Solar + Generator",
    "water": "Treated Borehole + Central Water",
    "security": "Gated + 24/7 Security + CCTV + Concierge",
    "parking": "Garage for 3 + Visitor Parking",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title + Inspection Verified",
      "date": "2026-11-02",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80"
    ],
    "charges": {
      "service": 800000,
      "caution": 1500000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 800000,
        "refundable": false,
        "note": "Annual service incl. pool and gym"
      },
      {
        "label": "Agency Fee",
        "amount": 1800000,
        "refundable": false,
        "note": "One-off agency fee for this listing"
      },
      {
        "label": "Legal Fee",
        "amount": 900000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 1500000,
        "refundable": true,
        "note": "Refundable if no damage"
      }
    ],
    "agent": {
      "name": "Tunde Bakare",
      "agency": "Ikoyi Luxury Estates",
      "phone": "+234 805 987 6543",
      "email": "tunde@ikoyiluxury.example.ng",
      "verified": true,
      "listingsCount": 18
    },
    "listingDate": "2026-11-02",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Solar + Generator",
      "water": "Treated Borehole + Central Water",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP003",
    "slug": "yaba-2bed-apartment",
    "title": "Cozy 2-Bed Apartment in Yaba",
    "description": "Well-located 2-bed flat near UNILAG and Yaba Tech, ideal for young professionals. Fitted kitchen, POP ceiling, good water.",
    "state": "Lagos",
    "lga": "Lagos Mainland",
    "city": "Yaba",
    "neighbourhood": "Yaba",
    "address": "Herbert Macaulay Way, Yaba, Lagos",
    "lat": 6.5158,
    "lng": 3.3768,
    "type": "Apartment",
    "category": "rent",
    "price": 2200000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 3,
    "size": "110 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Renovated",
    "amenities": [
      "Fitted Kitchen",
      "POP Ceiling",
      "Prepaid Meter",
      "Parking for 1",
      "Water Treatment"
    ],
    "electricity": "PHCN + Inverter Backup",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-21",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 120000,
      "caution": 220000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 120000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 220000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 110000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 220000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Kemi Ogundele",
      "agency": "Mainland Homes Lagos",
      "phone": "+234 802 555 6677",
      "email": "kemi@mainlandhomes.example.ng",
      "verified": true,
      "listingsCount": 12
    },
    "listingDate": "2026-09-21",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter Backup",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP004",
    "slug": "ikeja-gra-4bed-detached-sale",
    "title": "4-Bed Detached Duplex in Ikeja GRA - For Sale",
    "description": "Solid 4-bed detached duplex in quiet Ikeja GRA with boys quarters, ample parking and title documents ready. Family or investment purchase.",
    "state": "Lagos",
    "lga": "Ikeja",
    "city": "Ikeja",
    "neighbourhood": "Ikeja GRA",
    "address": "Opebi Road, Ikeja GRA, Lagos",
    "lat": 6.6018,
    "lng": 3.3515,
    "type": "Detached Duplex",
    "category": "sale",
    "price": 145000000,
    "frequency": "sale",
    "rentalFrequency": null,
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 5,
    "toilets": 6,
    "size": "420 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Boys Quarters",
      "Fitted Kitchen",
      "Gated Compound",
      "CCTV",
      "Parking for 4",
      "POP Ceiling",
      "Water Treatment",
      "Prepaid Meter"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + 24/7 Security + CCTV",
    "parking": "Garage for 2 + Parking for 4",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "Title Verified - C of O",
      "date": "2026-10-02",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 0,
      "caution": 0
    },
    "chargesBreakdown": [
      {
        "label": "Agency Fee",
        "amount": 3600000,
        "refundable": false,
        "note": "Agency fee for this sale"
      },
      {
        "label": "Legal / Documentation",
        "amount": 2900000,
        "refundable": false,
        "note": "Legal and title processing"
      },
      {
        "label": "Survey Fee",
        "amount": 350000,
        "refundable": false,
        "note": "Survey and beacon"
      }
    ],
    "agent": {
      "name": "Tunde Bakare",
      "agency": "Ikoyi Luxury Estates",
      "phone": "+234 805 987 6543",
      "email": "tunde@ikoyiluxury.example.ng",
      "verified": true,
      "listingsCount": 18
    },
    "listingDate": "2026-10-02",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP005",
    "slug": "ajah-3bed-semi-detached",
    "title": "Spacious 3-Bed Semi-Detached in Ajah",
    "description": "Modern 3-bed semi-detached in Ajah with fitted kitchen, family lounge, en-suite rooms and easy access to Lekki-Epe Expressway.",
    "state": "Lagos",
    "lga": "Eti-Osa",
    "city": "Ajah",
    "neighbourhood": "Ajah",
    "address": "Ajah Road, Ajah, Lagos",
    "lat": 6.4698,
    "lng": 3.5852,
    "type": "Semi-Detached Duplex",
    "category": "rent",
    "price": 4800000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 4,
    "toilets": 4,
    "size": "200 sqm",
    "furnishing": "Unfurnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "Gated Compound",
      "CCTV",
      "Parking for 2",
      "POP Ceiling",
      "Prepaid Meter"
    ],
    "electricity": "PHCN + Inverter + Generator",
    "water": "Borehole + Tank",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-08-30",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Soon",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80"
    ],
    "charges": {
      "service": 200000,
      "caution": 480000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 200000,
        "refundable": false,
        "note": "Annual estate service"
      },
      {
        "label": "Agency Fee",
        "amount": 480000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 240000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 480000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Adaeze Okafor",
      "agency": "Lekki Prime Homes",
      "phone": "+234 803 123 4567",
      "email": "adaeze@lekkiprime.example.ng",
      "verified": true,
      "listingsCount": 24
    },
    "listingDate": "2026-08-30",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter + Generator",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP006",
    "slug": "chevron-2bed-maisonette",
    "title": "2-Bed Maisonette in Chevron, Lekki",
    "description": "Two-storey maisonette in Chevron with open-plan kitchen, balcony, and shared pool. Quiet estate, close to schools.",
    "state": "Lagos",
    "lga": "Eti-Osa",
    "city": "Chevron",
    "neighbourhood": "Chevron",
    "address": "Chevron Drive, Lekki, Lagos",
    "lat": 6.4488,
    "lng": 3.5456,
    "type": "Maisonette",
    "category": "rent",
    "price": 3900000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 3,
    "toilets": 3,
    "size": "145 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Swimming Pool",
      "Fitted Kitchen",
      "Balcony",
      "Gated Compound",
      "Parking for 2",
      "CCTV"
    ],
    "electricity": "24/7 Power + Inverter",
    "water": "Treated Borehole",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 2",
    "internet": "Fibre Installed",
    "verification": {
      "status": "pending",
      "checked": "Inspection Pending",
      "date": "2026-11-10",
      "badge": "Pending"
    },
    "verificationStatus": "pending",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 180000,
      "caution": 390000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 180000,
        "refundable": false,
        "note": "Annual service incl. pool"
      },
      {
        "label": "Agency Fee",
        "amount": 390000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 195000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 390000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Adaeze Okafor",
      "agency": "Lekki Prime Homes",
      "phone": "+234 803 123 4567",
      "email": "adaeze@lekkiprime.example.ng",
      "verified": true,
      "listingsCount": 24
    },
    "listingDate": "2026-11-10",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Inverter",
      "water": "Treated Borehole",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP007",
    "slug": "surulere-1bed-mini-flat-monthly",
    "title": "1-Bed Mini-Flat in Surulere - Monthly Option",
    "description": "Compact 1-bed mini-flat in Surulere. Landlord offers genuine monthly payment. Ideal for single professional. Price shown is per month.",
    "state": "Lagos",
    "lga": "Surulere",
    "city": "Surulere",
    "neighbourhood": "Surulere",
    "address": "Bode Thomas Street, Surulere, Lagos",
    "lat": 6.4968,
    "lng": 3.3548,
    "type": "Mini-Flat",
    "category": "rent",
    "price": 95000,
    "frequency": "per month",
    "rentalFrequency": "per month",
    "monthlyPaymentOffered": true,
    "beds": 1,
    "baths": 1,
    "toilets": 2,
    "size": "55 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Prepaid Meter",
      "Parking for 1",
      "Water Treatment"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-11-12",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80"
    ],
    "charges": {
      "service": 15000,
      "caution": 95000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 15000,
        "refundable": false,
        "note": "Monthly service"
      },
      {
        "label": "Agency Fee",
        "amount": 95000,
        "refundable": false,
        "note": "One-off agency fee equal to one month rent for this listing"
      },
      {
        "label": "Legal Fee",
        "amount": 30000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 95000,
        "refundable": true,
        "note": "Refundable - one month"
      }
    ],
    "agent": {
      "name": "Kemi Ogundele",
      "agency": "Mainland Homes Lagos",
      "phone": "+234 802 555 6677",
      "email": "kemi@mainlandhomes.example.ng",
      "verified": true,
      "listingsCount": 12
    },
    "listingDate": "2026-11-12",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP008",
    "slug": "epe-3bed-bungalow",
    "title": "3-Bed Family Bungalow in Epe",
    "description": "Spacious bungalow in Epe with large compound, garden, and quiet neighbourhood. Good for family seeking space and calm.",
    "state": "Lagos",
    "lga": "Epe",
    "city": "Epe",
    "neighbourhood": "Epe",
    "address": "Epe Road, Epe, Lagos",
    "lat": 6.5921,
    "lng": 3.9836,
    "type": "Bungalow",
    "category": "rent",
    "price": 1800000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 3,
    "size": "180 sqm",
    "furnishing": "Unfurnished",
    "condition": "Well Maintained",
    "amenities": [
      "Large Compound",
      "Garden",
      "Parking for 3",
      "Water Treatment",
      "Prepaid Meter"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-07-15",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
    ],
    "charges": {
      "service": 90000,
      "caution": 180000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 90000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 180000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 90000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 180000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Adaeze Okafor",
      "agency": "Lekki Prime Homes",
      "phone": "+234 803 123 4567",
      "email": "adaeze@lekkiprime.example.ng",
      "verified": true,
      "listingsCount": 24
    },
    "listingDate": "2026-07-15",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP009",
    "slug": "wuse2-3bed-apartment",
    "title": "3-Bed Apartment in Wuse 2, Abuja",
    "description": "Modern 3-bed apartment in Wuse 2 with fitted kitchen, balcony, elevator and 24/7 power. Close to offices and restaurants.",
    "state": "Abuja",
    "lga": "Abuja Municipal",
    "city": "Wuse 2",
    "neighbourhood": "Wuse 2",
    "address": "Adetokunbo Ademola Crescent, Wuse 2, Abuja",
    "lat": 9.0643,
    "lng": 7.4896,
    "type": "Apartment",
    "category": "rent",
    "price": 7500000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "170 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Elevator",
      "Fitted Kitchen",
      "Balcony",
      "Gym",
      "Parking for 2",
      "CCTV",
      "24/7 Power"
    ],
    "electricity": "24/7 Power + Generator + Inverter",
    "water": "Central Water + Borehole",
    "security": "Gated + 24/7 Security + CCTV",
    "parking": "Parking for 2",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-10-25",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 300000,
      "caution": 750000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 300000,
        "refundable": false,
        "note": "Annual service incl. elevator"
      },
      {
        "label": "Agency Fee",
        "amount": 750000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 375000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 750000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Fatima Abdullahi",
      "agency": "Capital Homes Abuja",
      "phone": "+234 809 555 0123",
      "email": "fatima@capitalhomes.example.ng",
      "verified": true,
      "listingsCount": 31
    },
    "listingDate": "2026-10-25",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Generator + Inverter",
      "water": "Central Water + Borehole",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP010",
    "slug": "maitama-5bed-detached",
    "title": "5-Bed Luxury Detached Duplex in Maitama",
    "description": "Grand 5-bed detached duplex in Maitama with swimming pool, cinema, BQ, and manicured garden. Premium diplomatic zone.",
    "state": "Abuja",
    "lga": "Abuja Municipal",
    "city": "Maitama",
    "neighbourhood": "Maitama",
    "address": "Maitama Avenue, Maitama, Abuja",
    "lat": 9.0833,
    "lng": 7.4958,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 22000000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 5,
    "baths": 6,
    "toilets": 7,
    "size": "550 sqm",
    "furnishing": "Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Swimming Pool",
      "Cinema",
      "Gym",
      "Boys Quarters",
      "Garden",
      "Smart Home",
      "Elevator",
      "Parking for 5"
    ],
    "electricity": "24/7 Power + Solar + Generator",
    "water": "Borehole + Treatment + Central",
    "security": "Gated + 24/7 Security + CCTV + Intercom",
    "parking": "Garage for 3 + Parking for 5",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title + Inspection Verified",
      "date": "2026-11-05",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
    ],
    "charges": {
      "service": 1000000,
      "caution": 2000000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 1000000,
        "refundable": false,
        "note": "Annual service incl. pool"
      },
      {
        "label": "Agency Fee",
        "amount": 2200000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 1100000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 2000000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Fatima Abdullahi",
      "agency": "Capital Homes Abuja",
      "phone": "+234 809 555 0123",
      "email": "fatima@capitalhomes.example.ng",
      "verified": true,
      "listingsCount": 31
    },
    "listingDate": "2026-11-05",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Solar + Generator",
      "water": "Borehole + Treatment + Central",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP011",
    "slug": "gwarinpa-4bed-terrace",
    "title": "4-Bed Terrace Duplex in Gwarinpa",
    "description": "Family terrace in Gwarinpa with 4 beds, family lounge, fitted kitchen and ample parking. Close to schools and market.",
    "state": "Abuja",
    "lga": "Abuja Municipal",
    "city": "Gwarinpa",
    "neighbourhood": "Gwarinpa",
    "address": "3rd Avenue, Gwarinpa, Abuja",
    "lat": 9.1068,
    "lng": 7.4156,
    "type": "Terrace Duplex",
    "category": "rent",
    "price": 5200000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 4,
    "toilets": 5,
    "size": "240 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fitted Kitchen",
      "Family Lounge",
      "Gated Compound",
      "Parking for 3",
      "POP Ceiling",
      "Water Treatment"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-10",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80"
    ],
    "charges": {
      "service": 220000,
      "caution": 520000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 220000,
        "refundable": false,
        "note": "Annual estate service"
      },
      {
        "label": "Agency Fee",
        "amount": 520000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 260000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 520000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Fatima Abdullahi",
      "agency": "Capital Homes Abuja",
      "phone": "+234 809 555 0123",
      "email": "fatima@capitalhomes.example.ng",
      "verified": true,
      "listingsCount": 31
    },
    "listingDate": "2026-09-10",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP012",
    "slug": "katampe-2bed-apartment",
    "title": "2-Bed Apartment in Katampe, Abuja",
    "description": "Bright 2-bed apartment in Katampe with balcony and city views. New estate, secure and quiet.",
    "state": "Abuja",
    "lga": "Abuja Municipal",
    "city": "Katampe",
    "neighbourhood": "Katampe",
    "address": "Katampe Road, Katampe, Abuja",
    "lat": 9.0965,
    "lng": 7.4789,
    "type": "Apartment",
    "category": "rent",
    "price": 3400000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 3,
    "size": "120 sqm",
    "furnishing": "Unfurnished",
    "condition": "Newly Built",
    "amenities": [
      "Balcony",
      "Fitted Kitchen",
      "Parking for 2",
      "CCTV",
      "Elevator"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "pending",
      "checked": "Inspection Pending",
      "date": "2026-10-30",
      "badge": "Pending"
    },
    "verificationStatus": "pending",
    "availability": "Available Soon",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 150000,
      "caution": 340000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 150000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 340000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 170000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 340000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Fatima Abdullahi",
      "agency": "Capital Homes Abuja",
      "phone": "+234 809 555 0123",
      "email": "fatima@capitalhomes.example.ng",
      "verified": true,
      "listingsCount": 31
    },
    "listingDate": "2026-10-30",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP013",
    "slug": "jahi-3bed-semi-sale",
    "title": "3-Bed Semi-Detached in Jahi - For Sale",
    "description": "Neat 3-bed semi-detached in Jahi, Abuja. Title ready, good road access, close to airport road.",
    "state": "Abuja",
    "lga": "Abuja Municipal",
    "city": "Jahi",
    "neighbourhood": "Jahi",
    "address": "Jahi District, Abuja",
    "lat": 9.1123,
    "lng": 7.4321,
    "type": "Semi-Detached Duplex",
    "category": "sale",
    "price": 85000000,
    "frequency": "sale",
    "rentalFrequency": null,
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 4,
    "toilets": 4,
    "size": "210 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 2",
      "POP Ceiling",
      "Water Treatment"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "Title Verified - R of O",
      "date": "2026-08-20",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 0,
      "caution": 0
    },
    "chargesBreakdown": [
      {
        "label": "Agency Fee",
        "amount": 2125000,
        "refundable": false,
        "note": "Agency fee for this sale"
      },
      {
        "label": "Legal / Documentation",
        "amount": 1700000,
        "refundable": false,
        "note": "Legal and title processing"
      },
      {
        "label": "Survey Fee",
        "amount": 300000,
        "refundable": false,
        "note": "Survey"
      }
    ],
    "agent": {
      "name": "Fatima Abdullahi",
      "agency": "Capital Homes Abuja",
      "phone": "+234 809 555 0123",
      "email": "fatima@capitalhomes.example.ng",
      "verified": true,
      "listingsCount": 31
    },
    "listingDate": "2026-08-20",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP014",
    "slug": "bodija-3bed-detached",
    "title": "3-Bed Detached Duplex in Bodija, Ibadan",
    "description": "Well-maintained 3-bed detached in Bodija with large compound, BQ and mature trees. Close to Bodija market and schools.",
    "state": "Oyo",
    "lga": "Ibadan North",
    "city": "Bodija",
    "neighbourhood": "Bodija",
    "address": "Bodija Road, Ibadan, Oyo",
    "lat": 7.4382,
    "lng": 3.9058,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 2800000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 4,
    "toilets": 4,
    "size": "230 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Boys Quarters",
      "Large Compound",
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 3"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-18",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80"
    ],
    "charges": {
      "service": 140000,
      "caution": 280000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 140000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 280000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 140000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 280000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Olumide Adeyemi",
      "agency": "Ibadan Property Hub",
      "phone": "+234 807 222 3344",
      "email": "olumide@ibadanhub.example.ng",
      "verified": true,
      "listingsCount": 19
    },
    "listingDate": "2026-09-18",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP015",
    "slug": "akobo-2bed-apartment",
    "title": "2-Bed Apartment in Akobo, Ibadan",
    "description": "Affordable 2-bed apartment in Akobo with fitted kitchen, prepaid meter and good water. Ideal for young family.",
    "state": "Oyo",
    "lga": "Ibadan North-East",
    "city": "Akobo",
    "neighbourhood": "Akobo",
    "address": "Akobo Road, Ibadan, Oyo",
    "lat": 7.4567,
    "lng": 3.9456,
    "type": "Apartment",
    "category": "rent",
    "price": 1200000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 3,
    "size": "105 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Fitted Kitchen",
      "Prepaid Meter",
      "Parking for 1",
      "Water Treatment"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-10-12",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 60000,
      "caution": 120000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 60000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 120000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 60000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 120000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Olumide Adeyemi",
      "agency": "Ibadan Property Hub",
      "phone": "+234 807 222 3344",
      "email": "olumide@ibadanhub.example.ng",
      "verified": true,
      "listingsCount": 19
    },
    "listingDate": "2026-10-12",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP016",
    "slug": "jericho-4bed-semi",
    "title": "4-Bed Semi-Detached in Jericho, Ibadan",
    "description": "Spacious 4-bed semi-detached in Jericho GRA with family lounge, fitted kitchen and ample parking.",
    "state": "Oyo",
    "lga": "Ibadan North-West",
    "city": "Jericho",
    "neighbourhood": "Jericho",
    "address": "Jericho GRA, Ibadan, Oyo",
    "lat": 7.4234,
    "lng": 3.8976,
    "type": "Semi-Detached Duplex",
    "category": "rent",
    "price": 3500000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 4,
    "toilets": 5,
    "size": "260 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Family Lounge",
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 3",
      "POP Ceiling"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-11-01",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 180000,
      "caution": 350000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 180000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 350000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 175000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 350000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Olumide Adeyemi",
      "agency": "Ibadan Property Hub",
      "phone": "+234 807 222 3344",
      "email": "olumide@ibadanhub.example.ng",
      "verified": true,
      "listingsCount": 19
    },
    "listingDate": "2026-11-01",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP017",
    "slug": "oluyole-3bed-bungalow-sale",
    "title": "3-Bed Bungalow in Oluyole - For Sale",
    "description": "Neat 3-bed bungalow in Oluyole Estate, Ibadan. Fenced and gated, title ready, quiet estate.",
    "state": "Oyo",
    "lga": "Ibadan South-West",
    "city": "Oluyole",
    "neighbourhood": "Oluyole",
    "address": "Oluyole Estate, Ibadan, Oyo",
    "lat": 7.3789,
    "lng": 3.8912,
    "type": "Bungalow",
    "category": "sale",
    "price": 42000000,
    "frequency": "sale",
    "rentalFrequency": null,
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "190 sqm",
    "furnishing": "Unfurnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fenced Compound",
      "Garden",
      "Parking for 2",
      "Water Treatment"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "Title Verified",
      "date": "2026-07-28",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
    ],
    "charges": {
      "service": 0,
      "caution": 0
    },
    "chargesBreakdown": [
      {
        "label": "Agency Fee",
        "amount": 1050000,
        "refundable": false,
        "note": "Agency fee for this sale"
      },
      {
        "label": "Legal / Documentation",
        "amount": 840000,
        "refundable": false,
        "note": "Legal and title"
      },
      {
        "label": "Survey Fee",
        "amount": 250000,
        "refundable": false,
        "note": "Survey"
      }
    ],
    "agent": {
      "name": "Olumide Adeyemi",
      "agency": "Ibadan Property Hub",
      "phone": "+234 807 222 3344",
      "email": "olumide@ibadanhub.example.ng",
      "verified": true,
      "listingsCount": 19
    },
    "listingDate": "2026-07-28",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP018",
    "slug": "gra-ph-4bed-detached",
    "title": "4-Bed Detached Duplex in GRA Phase 2, Port Harcourt",
    "description": "Premium 4-bed detached in GRA Phase 2 with pool, fitted kitchen and 24/7 power. Close to business district.",
    "state": "Rivers",
    "lga": "Port Harcourt",
    "city": "GRA",
    "neighbourhood": "GRA Phase 2",
    "address": "GRA Phase 2, Port Harcourt, Rivers",
    "lat": 4.7891,
    "lng": 7.0098,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 6000000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 5,
    "toilets": 5,
    "size": "300 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Swimming Pool",
      "Fitted Kitchen",
      "Gated Compound",
      "CCTV",
      "Parking for 4",
      "POP Ceiling"
    ],
    "electricity": "24/7 Power + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + 24/7 Security + CCTV",
    "parking": "Parking for 4",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-10-05",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 300000,
      "caution": 600000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 300000,
        "refundable": false,
        "note": "Annual service incl. pool"
      },
      {
        "label": "Agency Fee",
        "amount": 600000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 300000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 600000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Chidinma Eze",
      "agency": "Garden City Rentals",
      "phone": "+234 806 777 8899",
      "email": "chidinma@gardencity.example.ng",
      "verified": true,
      "listingsCount": 22
    },
    "listingDate": "2026-10-05",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP019",
    "slug": "transamadi-3bed-terrace",
    "title": "3-Bed Terrace Duplex in Trans-Amadi, Port Harcourt",
    "description": "Modern 3-bed terrace in Trans-Amadi with fitted kitchen, family lounge and secure estate.",
    "state": "Rivers",
    "lga": "Port Harcourt",
    "city": "Trans-Amadi",
    "neighbourhood": "Trans-Amadi",
    "address": "Trans-Amadi, Port Harcourt, Rivers",
    "lat": 4.8123,
    "lng": 7.0456,
    "type": "Terrace Duplex",
    "category": "rent",
    "price": 4200000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "190 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fitted Kitchen",
      "Family Lounge",
      "Gated Compound",
      "Parking for 2",
      "CCTV"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-25",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80"
    ],
    "charges": {
      "service": 200000,
      "caution": 420000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 200000,
        "refundable": false,
        "note": "Annual estate service"
      },
      {
        "label": "Agency Fee",
        "amount": 420000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 210000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 420000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Chidinma Eze",
      "agency": "Garden City Rentals",
      "phone": "+234 806 777 8899",
      "email": "chidinma@gardencity.example.ng",
      "verified": true,
      "listingsCount": 22
    },
    "listingDate": "2026-09-25",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP020",
    "slug": "woji-2bed-apartment",
    "title": "2-Bed Apartment in Woji, Port Harcourt",
    "description": "Neat 2-bed apartment in Woji with good water, prepaid meter and secure compound.",
    "state": "Rivers",
    "lga": "Obio-Akpor",
    "city": "Woji",
    "neighbourhood": "Woji",
    "address": "Woji Road, Port Harcourt, Rivers",
    "lat": 4.8345,
    "lng": 7.0678,
    "type": "Apartment",
    "category": "rent",
    "price": 1800000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 3,
    "size": "110 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Prepaid Meter",
      "Fitted Kitchen",
      "Parking for 1",
      "Water Treatment"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-08-15",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 90000,
      "caution": 180000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 90000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 180000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 90000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 180000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Chidinma Eze",
      "agency": "Garden City Rentals",
      "phone": "+234 806 777 8899",
      "email": "chidinma@gardencity.example.ng",
      "verified": true,
      "listingsCount": 22
    },
    "listingDate": "2026-08-15",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP021",
    "slug": "eliozu-3bed-bungalow",
    "title": "3-Bed Bungalow in Eliozu, Port Harcourt",
    "description": "Family bungalow in Eliozu with large compound, garden and ample parking. Quiet street.",
    "state": "Rivers",
    "lga": "Obio-Akpor",
    "city": "Eliozu",
    "neighbourhood": "Eliozu",
    "address": "Eliozu Road, Port Harcourt, Rivers",
    "lat": 4.8456,
    "lng": 7.089,
    "type": "Bungalow",
    "category": "rent",
    "price": 2400000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 3,
    "size": "175 sqm",
    "furnishing": "Unfurnished",
    "condition": "Well Maintained",
    "amenities": [
      "Large Compound",
      "Garden",
      "Parking for 3",
      "Water Treatment"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "unverified",
      "checked": "Not Yet Verified",
      "date": "2026-10-28",
      "badge": "Unverified"
    },
    "verificationStatus": "unverified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
    ],
    "charges": {
      "service": 120000,
      "caution": 240000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 120000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 240000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 120000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 240000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Chidinma Eze",
      "agency": "Garden City Rentals",
      "phone": "+234 806 777 8899",
      "email": "chidinma@gardencity.example.ng",
      "verified": true,
      "listingsCount": 22
    },
    "listingDate": "2026-10-28",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP022",
    "slug": "ibara-3bed-semi",
    "title": "3-Bed Semi-Detached in Ibara, Abeokuta",
    "description": "Modern 3-bed semi-detached in Ibara GRA, Abeokuta. Fitted kitchen, family lounge, secure estate.",
    "state": "Ogun",
    "lga": "Abeokuta South",
    "city": "Ibara",
    "neighbourhood": "Ibara",
    "address": "Ibara GRA, Abeokuta, Ogun",
    "lat": 7.1556,
    "lng": 3.3456,
    "type": "Semi-Detached Duplex",
    "category": "rent",
    "price": 1900000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "185 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "Family Lounge",
      "Gated Compound",
      "Parking for 2",
      "POP Ceiling"
    ],
    "electricity": "PHCN + Inverter + Generator",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-30",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 95000,
      "caution": 190000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 95000,
        "refundable": false,
        "note": "Annual estate service"
      },
      {
        "label": "Agency Fee",
        "amount": 190000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 95000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 190000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Segun Alabi",
      "agency": "Ogun Homes & Co",
      "phone": "+234 803 444 1122",
      "email": "segun@ogunhomes.example.ng",
      "verified": true,
      "listingsCount": 15
    },
    "listingDate": "2026-09-30",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter + Generator",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP023",
    "slug": "mowe-3bed-terrace",
    "title": "3-Bed Terrace Duplex in Mowe",
    "description": "New 3-bed terrace in Mowe, close to Redemption Camp and Lagos-Ibadan Expressway. Good for commuters.",
    "state": "Ogun",
    "lga": "Obafemi-Owode",
    "city": "Mowe",
    "neighbourhood": "Mowe",
    "address": "Mowe, Ogun",
    "lat": 6.839,
    "lng": 3.4312,
    "type": "Terrace Duplex",
    "category": "rent",
    "price": 1500000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "175 sqm",
    "furnishing": "Unfurnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 2",
      "POP Ceiling"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-10-15",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 75000,
      "caution": 150000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 75000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 150000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 75000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 150000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Segun Alabi",
      "agency": "Ogun Homes & Co",
      "phone": "+234 803 444 1122",
      "email": "segun@ogunhomes.example.ng",
      "verified": true,
      "listingsCount": 15
    },
    "listingDate": "2026-10-15",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP024",
    "slug": "ota-2bed-apartment",
    "title": "2-Bed Apartment in Ota",
    "description": "Affordable 2-bed apartment in Ota near Covenant University and industrial estate. Ideal for students and young workers.",
    "state": "Ogun",
    "lga": "Ado-Odo/Ota",
    "city": "Ota",
    "neighbourhood": "Ota",
    "address": "Ota Road, Ota, Ogun",
    "lat": 6.6889,
    "lng": 3.2321,
    "type": "Apartment",
    "category": "rent",
    "price": 900000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 2,
    "size": "95 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Prepaid Meter",
      "Fitted Kitchen",
      "Parking for 1"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-08-22",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 45000,
      "caution": 90000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 45000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 90000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 45000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 90000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Segun Alabi",
      "agency": "Ogun Homes & Co",
      "phone": "+234 803 444 1122",
      "email": "segun@ogunhomes.example.ng",
      "verified": true,
      "listingsCount": 15
    },
    "listingDate": "2026-08-22",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP025",
    "slug": "sagamu-4bed-detached-sale",
    "title": "4-Bed Detached Duplex in Sagamu - For Sale",
    "description": "Solid 4-bed detached in Sagamu with BQ, large compound and title ready. Good investment in growing town.",
    "state": "Ogun",
    "lga": "Sagamu",
    "city": "Sagamu",
    "neighbourhood": "Sagamu",
    "address": "Sagamu Road, Sagamu, Ogun",
    "lat": 6.8321,
    "lng": 3.6412,
    "type": "Detached Duplex",
    "category": "sale",
    "price": 38000000,
    "frequency": "sale",
    "rentalFrequency": null,
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 4,
    "toilets": 5,
    "size": "280 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Boys Quarters",
      "Large Compound",
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 3"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 3",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "Title Verified",
      "date": "2026-07-20",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80"
    ],
    "charges": {
      "service": 0,
      "caution": 0
    },
    "chargesBreakdown": [
      {
        "label": "Agency Fee",
        "amount": 950000,
        "refundable": false,
        "note": "Agency fee for this sale"
      },
      {
        "label": "Legal / Documentation",
        "amount": 760000,
        "refundable": false,
        "note": "Legal and title"
      },
      {
        "label": "Survey Fee",
        "amount": 250000,
        "refundable": false,
        "note": "Survey"
      }
    ],
    "agent": {
      "name": "Segun Alabi",
      "agency": "Ogun Homes & Co",
      "phone": "+234 803 444 1122",
      "email": "segun@ogunhomes.example.ng",
      "verified": true,
      "listingsCount": 15
    },
    "listingDate": "2026-07-20",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP026",
    "slug": "independence-3bed-apartment",
    "title": "3-Bed Apartment in Independence Layout, Enugu",
    "description": "Modern 3-bed apartment in Independence Layout with fitted kitchen, balcony and 24/7 power.",
    "state": "Enugu",
    "lga": "Enugu North",
    "city": "Independence Layout",
    "neighbourhood": "Independence Layout",
    "address": "Independence Layout, Enugu",
    "lat": 6.4489,
    "lng": 7.5134,
    "type": "Apartment",
    "category": "rent",
    "price": 2600000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "150 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "Balcony",
      "Elevator",
      "Parking for 2",
      "CCTV",
      "24/7 Power"
    ],
    "electricity": "24/7 Power + Generator",
    "water": "Borehole + Treatment",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 2",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-10-08",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 130000,
      "caution": 260000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 130000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 260000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 130000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 260000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Ngozi Nwosu",
      "agency": "Coal City Properties",
      "phone": "+234 808 999 0011",
      "email": "ngozi@coalcity.example.ng",
      "verified": true,
      "listingsCount": 17
    },
    "listingDate": "2026-10-08",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Generator",
      "water": "Borehole + Treatment",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP027",
    "slug": "newhaven-4bed-detached",
    "title": "4-Bed Detached Duplex in New Haven, Enugu",
    "description": "Premium 4-bed detached in New Haven with pool, garden and ample parking. Quiet, green neighbourhood.",
    "state": "Enugu",
    "lga": "Enugu North",
    "city": "New Haven",
    "neighbourhood": "New Haven",
    "address": "New Haven, Enugu",
    "lat": 6.4623,
    "lng": 7.5234,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 4500000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 5,
    "toilets": 5,
    "size": "290 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Swimming Pool",
      "Garden",
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 4"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + 24/7 Security",
    "parking": "Parking for 4",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-12",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 225000,
      "caution": 450000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 225000,
        "refundable": false,
        "note": "Annual service incl. pool"
      },
      {
        "label": "Agency Fee",
        "amount": 450000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 225000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 450000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Ngozi Nwosu",
      "agency": "Coal City Properties",
      "phone": "+234 808 999 0011",
      "email": "ngozi@coalcity.example.ng",
      "verified": true,
      "listingsCount": 17
    },
    "listingDate": "2026-09-12",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP028",
    "slug": "transeekulu-2bed-apartment",
    "title": "2-Bed Apartment in Trans-Ekulu, Enugu",
    "description": "Neat 2-bed apartment in Trans-Ekulu with fitted kitchen and good water. Close to market and schools.",
    "state": "Enugu",
    "lga": "Enugu East",
    "city": "Trans-Ekulu",
    "neighbourhood": "Trans-Ekulu",
    "address": "Trans-Ekulu, Enugu",
    "lat": 6.4789,
    "lng": 7.5345,
    "type": "Apartment",
    "category": "rent",
    "price": 1400000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 3,
    "size": "105 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Fitted Kitchen",
      "Prepaid Meter",
      "Parking for 1"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-08-28",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 70000,
      "caution": 140000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 70000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 140000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 70000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 140000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Ngozi Nwosu",
      "agency": "Coal City Properties",
      "phone": "+234 808 999 0011",
      "email": "ngozi@coalcity.example.ng",
      "verified": true,
      "listingsCount": 17
    },
    "listingDate": "2026-08-28",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP029",
    "slug": "emene-3bed-bungalow",
    "title": "3-Bed Bungalow in Emene, Enugu",
    "description": "Family bungalow in Emene with large compound and garden. Affordable family home.",
    "state": "Enugu",
    "lga": "Enugu East",
    "city": "Emene",
    "neighbourhood": "Emene",
    "address": "Emene, Enugu",
    "lat": 6.489,
    "lng": 7.5456,
    "type": "Bungalow",
    "category": "rent",
    "price": 1100000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 2,
    "toilets": 3,
    "size": "160 sqm",
    "furnishing": "Unfurnished",
    "condition": "Well Maintained",
    "amenities": [
      "Large Compound",
      "Garden",
      "Parking for 2"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "pending",
      "checked": "Inspection Pending",
      "date": "2026-10-20",
      "badge": "Pending"
    },
    "verificationStatus": "pending",
    "availability": "Available Soon",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
    ],
    "charges": {
      "service": 55000,
      "caution": 110000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 55000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 110000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 55000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 110000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Ngozi Nwosu",
      "agency": "Coal City Properties",
      "phone": "+234 808 999 0011",
      "email": "ngozi@coalcity.example.ng",
      "verified": true,
      "listingsCount": 17
    },
    "listingDate": "2026-10-20",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP030",
    "slug": "gra-benin-4bed-detached",
    "title": "4-Bed Detached Duplex in GRA, Benin City",
    "description": "Premium 4-bed detached in GRA Benin City with pool, fitted kitchen and 24/7 power. Close to airport.",
    "state": "Edo",
    "lga": "Oredo",
    "city": "GRA",
    "neighbourhood": "GRA Benin",
    "address": "GRA, Benin City, Edo",
    "lat": 6.3356,
    "lng": 5.6034,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 3200000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 4,
    "toilets": 5,
    "size": "270 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Swimming Pool",
      "Fitted Kitchen",
      "Gated Compound",
      "CCTV",
      "Parking for 3",
      "POP Ceiling"
    ],
    "electricity": "24/7 Power + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + 24/7 Security + CCTV",
    "parking": "Parking for 3",
    "internet": "Fibre Installed",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-11-08",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
    ],
    "charges": {
      "service": 160000,
      "caution": 320000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 160000,
        "refundable": false,
        "note": "Annual service incl. pool"
      },
      {
        "label": "Agency Fee",
        "amount": 320000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 160000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 320000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Osas Ehigie",
      "agency": "Benin City Realty",
      "phone": "+234 805 333 7788",
      "email": "osas@beninrealty.example.ng",
      "verified": true,
      "listingsCount": 21
    },
    "listingDate": "2026-11-08",
    "featured": true,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "24/7 Power + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Installed"
    }
  },
  {
    "id": "PROP031",
    "slug": "ugbowo-2bed-apartment",
    "title": "2-Bed Apartment in Ugbowo, Benin City",
    "description": "Affordable 2-bed apartment in Ugbowo near UNIBEN. Ideal for students and young professionals.",
    "state": "Edo",
    "lga": "Oredo",
    "city": "Ugbowo",
    "neighbourhood": "Ugbowo",
    "address": "Ugbowo Road, Benin City, Edo",
    "lat": 6.3567,
    "lng": 5.6123,
    "type": "Apartment",
    "category": "rent",
    "price": 950000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 2,
    "baths": 2,
    "toilets": 2,
    "size": "95 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Prepaid Meter",
      "Fitted Kitchen",
      "Parking for 1"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-09-05",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 47500,
      "caution": 95000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 47500,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 95000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 47500,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 95000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Osas Ehigie",
      "agency": "Benin City Realty",
      "phone": "+234 805 333 7788",
      "email": "osas@beninrealty.example.ng",
      "verified": true,
      "listingsCount": 21
    },
    "listingDate": "2026-09-05",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP032",
    "slug": "ekenwan-3bed-semi",
    "title": "3-Bed Semi-Detached in Ekenwan, Benin City",
    "description": "Neat 3-bed semi-detached in Ekenwan with fitted kitchen, family lounge and secure compound.",
    "state": "Edo",
    "lga": "Oredo",
    "city": "Ekenwan",
    "neighbourhood": "Ekenwan",
    "address": "Ekenwan Road, Benin City, Edo",
    "lat": 6.3234,
    "lng": 5.589,
    "type": "Semi-Detached Duplex",
    "category": "rent",
    "price": 1600000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "170 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fitted Kitchen",
      "Family Lounge",
      "Gated Compound",
      "Parking for 2"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole + Tank",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-10-22",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 80000,
      "caution": 160000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 80000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 160000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 80000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 160000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Osas Ehigie",
      "agency": "Benin City Realty",
      "phone": "+234 805 333 7788",
      "email": "osas@beninrealty.example.ng",
      "verified": true,
      "listingsCount": 21
    },
    "listingDate": "2026-10-22",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP033",
    "slug": "sapele-road-3bed-terrace-sale",
    "title": "3-Bed Terrace Duplex on Sapele Road - For Sale",
    "description": "Modern 3-bed terrace on Sapele Road, Benin City. Title ready, good road access.",
    "state": "Edo",
    "lga": "Oredo",
    "city": "Sapele Road",
    "neighbourhood": "Sapele Road",
    "address": "Sapele Road, Benin City, Edo",
    "lat": 6.3012,
    "lng": 5.5789,
    "type": "Terrace Duplex",
    "category": "sale",
    "price": 32000000,
    "frequency": "sale",
    "rentalFrequency": null,
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 4,
    "toilets": 4,
    "size": "200 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Newly Built",
    "amenities": [
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 2",
      "POP Ceiling"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Treatment",
    "security": "Gated + Security + CCTV",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "Title Verified",
      "date": "2026-08-10",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 0,
      "caution": 0
    },
    "chargesBreakdown": [
      {
        "label": "Agency Fee",
        "amount": 800000,
        "refundable": false,
        "note": "Agency fee for this sale"
      },
      {
        "label": "Legal / Documentation",
        "amount": 640000,
        "refundable": false,
        "note": "Legal and title"
      },
      {
        "label": "Survey Fee",
        "amount": 200000,
        "refundable": false,
        "note": "Survey"
      }
    ],
    "agent": {
      "name": "Osas Ehigie",
      "agency": "Benin City Realty",
      "phone": "+234 805 333 7788",
      "email": "osas@beninrealty.example.ng",
      "verified": true,
      "listingsCount": 21
    },
    "listingDate": "2026-08-10",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Treatment",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP034",
    "slug": "nassarawa-4bed-detached",
    "title": "4-Bed Detached Duplex in Nassarawa GRA, Kano",
    "description": "Premium 4-bed detached in Nassarawa GRA with large compound, BQ and fitted kitchen.",
    "state": "Kano",
    "lga": "Nassarawa",
    "city": "Nassarawa GRA",
    "neighbourhood": "Nassarawa GRA",
    "address": "Nassarawa GRA, Kano",
    "lat": 12.0123,
    "lng": 8.5234,
    "type": "Detached Duplex",
    "category": "rent",
    "price": 2800000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 4,
    "baths": 4,
    "toilets": 5,
    "size": "280 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Boys Quarters",
      "Large Compound",
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 4"
    ],
    "electricity": "PHCN + Generator + Inverter",
    "water": "Borehole + Tank",
    "security": "Gated + 24/7 Security",
    "parking": "Parking for 4",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID + Title Verified",
      "date": "2026-09-28",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80"
    ],
    "charges": {
      "service": 140000,
      "caution": 280000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 140000,
        "refundable": false,
        "note": "Annual compound service"
      },
      {
        "label": "Agency Fee",
        "amount": 280000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 140000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 280000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Musa Ibrahim",
      "agency": "Kano Prime Properties",
      "phone": "+234 809 111 2233",
      "email": "musa@kanoprime.example.ng",
      "verified": true,
      "listingsCount": 14
    },
    "listingDate": "2026-09-28",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator + Inverter",
      "water": "Borehole + Tank",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP035",
    "slug": "bompai-3bed-semi",
    "title": "3-Bed Semi-Detached in Bompai, Kano",
    "description": "Neat 3-bed semi-detached in Bompai with fitted kitchen and secure compound. Close to industrial area.",
    "state": "Kano",
    "lga": "Nassarawa",
    "city": "Bompai",
    "neighbourhood": "Bompai",
    "address": "Bompai Road, Kano",
    "lat": 12.0345,
    "lng": 8.5456,
    "type": "Semi-Detached Duplex",
    "category": "rent",
    "price": 1700000,
    "frequency": "per year",
    "rentalFrequency": "per year",
    "monthlyPaymentOffered": false,
    "beds": 3,
    "baths": 3,
    "toilets": 4,
    "size": "180 sqm",
    "furnishing": "Semi-Furnished",
    "condition": "Well Maintained",
    "amenities": [
      "Fitted Kitchen",
      "Gated Compound",
      "Parking for 2",
      "POP Ceiling"
    ],
    "electricity": "PHCN + Generator",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 2",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-10-10",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
    ],
    "charges": {
      "service": 85000,
      "caution": 170000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 85000,
        "refundable": false,
        "note": "Annual service"
      },
      {
        "label": "Agency Fee",
        "amount": 170000,
        "refundable": false,
        "note": "One-off agency fee"
      },
      {
        "label": "Legal Fee",
        "amount": 85000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 170000,
        "refundable": true,
        "note": "Refundable"
      }
    ],
    "agent": {
      "name": "Musa Ibrahim",
      "agency": "Kano Prime Properties",
      "phone": "+234 809 111 2233",
      "email": "musa@kanoprime.example.ng",
      "verified": true,
      "listingsCount": 14
    },
    "listingDate": "2026-10-10",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Generator",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  },
  {
    "id": "PROP036",
    "slug": "kano-municipal-2bed-monthly",
    "title": "2-Bed Apartment in Kano Municipal - Monthly Option",
    "description": "Compact 2-bed apartment in Kano Municipal. Landlord offers genuine monthly payment. Price shown is per month.",
    "state": "Kano",
    "lga": "Kano Municipal",
    "city": "Kano Municipal",
    "neighbourhood": "Kano Municipal",
    "address": "Murtala Mohammed Way, Kano",
    "lat": 12.0012,
    "lng": 8.5123,
    "type": "Apartment",
    "category": "rent",
    "price": 68000,
    "frequency": "per month",
    "rentalFrequency": "per month",
    "monthlyPaymentOffered": true,
    "beds": 2,
    "baths": 1,
    "toilets": 2,
    "size": "85 sqm",
    "furnishing": "Unfurnished",
    "condition": "Renovated",
    "amenities": [
      "Prepaid Meter",
      "Parking for 1"
    ],
    "electricity": "PHCN + Inverter",
    "water": "Borehole",
    "security": "Gated + Security",
    "parking": "Parking for 1",
    "internet": "Fibre Available",
    "verification": {
      "status": "verified",
      "checked": "ID Verified",
      "date": "2026-11-14",
      "badge": "Verified"
    },
    "verificationStatus": "verified",
    "availability": "Available Now",
    "availabilityStatus": "available",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    "charges": {
      "service": 10000,
      "caution": 68000
    },
    "chargesBreakdown": [
      {
        "label": "Service Charge",
        "amount": 10000,
        "refundable": false,
        "note": "Monthly service"
      },
      {
        "label": "Agency Fee",
        "amount": 68000,
        "refundable": false,
        "note": "One-off agency fee equal to one month rent for this listing"
      },
      {
        "label": "Legal Fee",
        "amount": 25000,
        "refundable": false,
        "note": "Tenancy agreement"
      },
      {
        "label": "Caution Deposit",
        "amount": 68000,
        "refundable": true,
        "note": "Refundable - one month"
      }
    ],
    "agent": {
      "name": "Musa Ibrahim",
      "agency": "Kano Prime Properties",
      "phone": "+234 809 111 2233",
      "email": "musa@kanoprime.example.ng",
      "verified": true,
      "listingsCount": 14
    },
    "listingDate": "2026-11-14",
    "featured": false,
    "isSampleData": true,
    "sampleDataNote": "SAMPLE DATA - Demonstration listing only, not a real property.",
    "utilities": {
      "power": "PHCN + Inverter",
      "water": "Borehole",
      "internet": "Fibre Available"
    }
  }
];

// Synthetic coverage for states that had no sample records. Locations are
// broad city/LGA references; no street address or map coordinates are invented.
const STATE_DEMO_SEEDS = [
  { state: "Abia", city: "Umuahia", lga: "Umuahia North", baseRent: 720000 },
  { state: "Adamawa", city: "Yola", lga: "Yola North", baseRent: 680000 },
  { state: "Akwa Ibom", city: "Uyo", lga: "Uyo", baseRent: 820000 },
  { state: "Anambra", city: "Awka", lga: "Awka South", baseRent: 900000 },
  { state: "Bauchi", city: "Bauchi", lga: "Bauchi", baseRent: 620000 },
  { state: "Bayelsa", city: "Yenagoa", lga: "Yenagoa", baseRent: 760000 },
  { state: "Benue", city: "Makurdi", lga: "Makurdi", baseRent: 650000 },
  { state: "Borno", city: "Maiduguri", lga: "Maiduguri", baseRent: 700000 },
  { state: "Cross River", city: "Calabar", lga: "Calabar Municipal", baseRent: 850000 },
  { state: "Delta", city: "Asaba", lga: "Oshimili South", baseRent: 950000 },
  { state: "Ebonyi", city: "Abakaliki", lga: "Abakaliki", baseRent: 620000 },
  { state: "Ekiti", city: "Ado-Ekiti", lga: "Ado Ekiti", baseRent: 640000 },
  { state: "Gombe", city: "Gombe", lga: "Gombe", baseRent: 680000 },
  { state: "Imo", city: "Owerri", lga: "Owerri Municipal", baseRent: 900000 },
  { state: "Jigawa", city: "Dutse", lga: "Dutse", baseRent: 620000 },
  { state: "Kaduna", city: "Kaduna", lga: "Kaduna North", baseRent: 980000 },
  { state: "Katsina", city: "Katsina", lga: "Katsina", baseRent: 700000 },
  { state: "Kebbi", city: "Birnin Kebbi", lga: "Birnin Kebbi", baseRent: 650000 },
  { state: "Kogi", city: "Lokoja", lga: "Lokoja", baseRent: 740000 },
  { state: "Kwara", city: "Ilorin", lga: "Ilorin West", baseRent: 880000 },
  { state: "Nasarawa", city: "Lafia", lga: "Lafia", baseRent: 780000 },
  { state: "Niger", city: "Minna", lga: "Chanchaga", baseRent: 820000 },
  { state: "Ondo", city: "Akure", lga: "Akure South", baseRent: 790000 },
  { state: "Osun", city: "Osogbo", lga: "Osogbo", baseRent: 700000 },
  { state: "Plateau", city: "Jos", lga: "Jos North", baseRent: 850000 },
  { state: "Sokoto", city: "Sokoto", lga: "Sokoto North", baseRent: 700000 },
  { state: "Taraba", city: "Jalingo", lga: "Jalingo", baseRent: 650000 },
  { state: "Yobe", city: "Damaturu", lga: "Damaturu", baseRent: 620000 },
  { state: "Zamfara", city: "Gusau", lga: "Gusau", baseRent: 650000 },
];

const STATE_DEMO_VARIANTS = [
  {
    type: "Mini-Flat",
    beds: 1,
    baths: 1,
    toilets: 1,
    size: "45 sqm",
    category: "rent",
    priceMultiplier: 1,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
    ],
  },
  {
    type: "Bungalow",
    beds: 3,
    baths: 2,
    toilets: 3,
    size: "145 sqm",
    category: "rent",
    priceMultiplier: 1.8,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    ],
  },
  {
    type: "Detached Duplex",
    beds: 4,
    baths: 4,
    toilets: 5,
    size: "260 sqm",
    category: "sale",
    priceMultiplier: 24,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
  },
];

function createStateDemoProperty(seed, variant, stateIndex, variantIndex) {
  const neighbourhoods = ["Central District", "Residential Layout", "New Layout"];
  const neighbourhood = `${seed.city} ${neighbourhoods[variantIndex]}`;
  const idNumber = 37 + stateIndex * STATE_DEMO_VARIANTS.length + variantIndex;
  const id = `PROP${String(idNumber).padStart(3, "0")}`;
  const categoryLabel = variant.category === "sale" ? "for sale" : "for rent";

  return {
    id,
    slug: `${seed.state.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${variant.type.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${variantIndex + 1}`,
    title: `${variant.beds}-Bed ${variant.type} in ${neighbourhood}`,
    description: `Synthetic ${categoryLabel} example for ${neighbourhood}, ${seed.city}, ${seed.state}. All details and pricing are sample values, not a live listing.`,
    state: seed.state,
    lga: seed.lga,
    city: seed.city,
    neighbourhood,
    address: "Not provided in sample data",
    type: variant.type,
    category: variant.category,
    price: Math.round(seed.baseRent * variant.priceMultiplier / 1000) * 1000,
    frequency: variant.category === "sale" ? "sale" : "per year",
    rentalFrequency: variant.category === "sale" ? null : "per year",
    monthlyPaymentOffered: false,
    beds: variant.beds,
    baths: variant.baths,
    toilets: variant.toilets,
    size: variant.size,
    furnishing: "Not provided in sample data",
    condition: "Not provided in sample data",
    amenities: [],
    electricity: "Not provided in sample data",
    water: "Not provided in sample data",
    security: "Not provided in sample data",
    parking: "Not provided in sample data",
    internet: "Not provided in sample data",
    verification: {
      status: "unverified",
      checked: "No checks performed — demonstration listing only",
      date: "",
      badge: "Unverified",
    },
    verificationStatus: "unverified",
    availability: "Demonstration only — not live",
    availabilityStatus: "sample",
    images: variant.images,
    chargesBreakdown: [],
    agent: {
      name: "Demonstration agent",
      agency: "Sample profile — not configured",
      phone: "",
      email: "",
      verified: false,
    },
    listingDate: "2026-01-01",
    featured: false,
    isSampleData: true,
    sampleDataNote: "SYNTHETIC SAMPLE DATA — not a real property, price, agent, availability or verification record.",
  };
}

function makeSampleDataClearlyDemonstrative(property) {
  return {
    ...property,
    verification: {
      ...(property.verification || {}),
      status: "unverified",
      checked: "No checks performed — demonstration listing only",
      date: "",
      badge: "Unverified",
    },
    verificationStatus: "unverified",
    availability: "Demonstration only — not live",
    availabilityStatus: "sample",
    agent: property.agent
      ? {
          name: "Demonstration agent",
          agency: "Sample profile — not configured",
          phone: "",
          email: "",
          verified: false,
        }
      : null,
    sampleDataNote: "SYNTHETIC SAMPLE DATA — not a real property, price, agent, availability or verification record.",
  };
}

export const PROPERTIES = [
  ...EXISTING_SAMPLE_PROPERTIES.map(makeSampleDataClearlyDemonstrative),
  ...STATE_DEMO_SEEDS.flatMap((seed, stateIndex) =>
    STATE_DEMO_VARIANTS.map((variant, variantIndex) =>
      createStateDemoProperty(seed, variant, stateIndex, variantIndex),
    ),
  ),
];

export function getPropertyById(id) {
  return PROPERTIES.find((p) => p.id === id) || null;
}

export function getPropertyBySlug(slug) {
  return PROPERTIES.find((p) => p.slug === slug) || null;
}

// Helpers for search / pages - all return copies, never mutate PROPERTIES
export function getSampleProperties() {
  return PROPERTIES.filter((p) => p.isSampleData);
}

export function getPropertiesByState(state) {
  const s = String(state || "").trim().toLowerCase();
  return PROPERTIES.filter((p) => p.state.toLowerCase() === s);
}

export function getPropertiesByCategory(category) {
  return PROPERTIES.filter((p) => p.category === category);
}
