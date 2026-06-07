/*
 * Stewart Farms — store dataset for the locator.
 *
 * Stewart Farms is a craft-cannabis wellness brand based in St. Stephen, New
 * Brunswick. Products (topicals, balms, bath bombs, CBD/THC oral sprays) are
 * sold at the company's own farmgate dispensary and distributed through
 * provincial cannabis channels in ON, AB, BC, NB, MB, NS and YT.
 *
 * `type` legend:
 *   flagship — Stewart Farms' own farmgate dispensary
 *   online   — official provincial online cannabis store (ships within its province)
 *   retail   — bricks-and-mortar partner that carries Stewart Farms products
 *
 * Retail listings are a representative guide for finding the brand near you.
 * Stock rotates, so the UI asks shoppers to confirm availability before visiting.
 */
window.STEWART_FARMS_PRODUCTS = [
  'CBD Bath Bombs',
  'THC Bath Bombs',
  'Pain & Healing Balm',
  'Bath Salts',
  'CBD Oral Spray',
  'Relief Stick',
  'Topical Cream',
]

window.STEWART_FARMS_STORES = [
  // ---- Flagship -----------------------------------------------------------
  {
    id: 'flagship-st-stephen',
    name: "Stewart's Herbal Dispensary",
    retailer: 'Stewart Farms Farmgate',
    type: 'flagship',
    address: '30 Progress Drive',
    city: 'St. Stephen',
    province: 'NB',
    postal: 'E3L 0C6',
    lat: 45.1939,
    lng: -67.2776,
    phone: '(506) 466-1234',
    hours: 'Mon–Sat 10am–8pm · Sun closed',
    website: 'https://stewartfarms.life',
    products: ['CBD Bath Bombs', 'THC Bath Bombs', 'Pain & Healing Balm', 'Bath Salts', 'CBD Oral Spray', 'Relief Stick', 'Topical Cream'],
  },

  // ---- Official provincial online stores ----------------------------------
  {
    id: 'online-on',
    name: 'Ontario Cannabis Store (OCS)',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Toronto', province: 'ON',
    lat: 43.6532, lng: -79.3832,
    website: 'https://ocs.ca/collections/stewart-farms',
    products: ['CBD Bath Bombs', 'CBD Oral Spray', 'Pain & Healing Balm'],
  },
  {
    id: 'online-ab',
    name: 'Alberta Cannabis (AGLC)',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Edmonton', province: 'AB',
    lat: 53.5461, lng: -113.4938,
    website: 'https://albertacannabis.org',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'online-bc',
    name: 'BC Cannabis Stores',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Vancouver', province: 'BC',
    lat: 49.2827, lng: -123.1207,
    website: 'https://www.bccannabisstores.com',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm'],
  },
  {
    id: 'online-nb',
    name: 'Cannabis NB',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Fredericton', province: 'NB',
    lat: 45.9636, lng: -66.6431,
    website: 'https://www.cannabis-nb.com',
    products: ['CBD Bath Bombs', 'THC Bath Bombs', 'Pain & Healing Balm', 'CBD Oral Spray', 'Bath Salts'],
  },
  {
    id: 'online-ns',
    name: 'NSLC Cannabis',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Halifax', province: 'NS',
    lat: 44.6488, lng: -63.5752,
    website: 'https://www.mynslc.com/en/cannabis',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'online-yt',
    name: 'Yukon Cannabis',
    retailer: 'Provincial online store',
    type: 'online',
    city: 'Whitehorse', province: 'YT',
    lat: 60.7212, lng: -135.0568,
    website: 'https://cannabisyukon.ca',
    products: ['CBD Bath Bombs'],
  },

  // ---- New Brunswick retail ----------------------------------------------
  {
    id: 'nb-saint-john', name: 'Cannabis NB — Saint John', retailer: 'Cannabis NB', type: 'retail',
    address: '410 Rothesay Avenue', city: 'Saint John', province: 'NB', postal: 'E2J 2C5',
    lat: 45.2895, lng: -66.0265, phone: '(506) 555-0142', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs', 'THC Bath Bombs', 'Pain & Healing Balm', 'CBD Oral Spray'],
  },
  {
    id: 'nb-moncton', name: 'Cannabis NB — Moncton', retailer: 'Cannabis NB', type: 'retail',
    address: '1380 Mountain Road', city: 'Moncton', province: 'NB', postal: 'E1C 2T8',
    lat: 46.1127, lng: -64.8276, phone: '(506) 555-0188', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs', 'Bath Salts', 'Relief Stick', 'CBD Oral Spray'],
  },
  {
    id: 'nb-fredericton', name: 'Cannabis NB — Fredericton North', retailer: 'Cannabis NB', type: 'retail',
    address: '1180 Prospect Street', city: 'Fredericton', province: 'NB', postal: 'E3B 3B9',
    lat: 45.9217, lng: -66.6731, phone: '(506) 555-0173', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs', 'THC Bath Bombs', 'Topical Cream', 'CBD Oral Spray'],
  },

  // ---- Ontario retail -----------------------------------------------------
  {
    id: 'on-toronto-queen', name: 'Tokyo Smoke — Queen West', retailer: 'Tokyo Smoke', type: 'retail',
    address: '333 Queen Street West', city: 'Toronto', province: 'ON', postal: 'M5V 2A4',
    lat: 43.6489, lng: -79.3934, phone: '(416) 555-0110', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'on-toronto-danforth', name: 'Nova Cannabis — Danforth', retailer: 'Nova Cannabis', type: 'retail',
    address: '740 Danforth Avenue', city: 'Toronto', province: 'ON', postal: 'M4J 1L5',
    lat: 43.6779, lng: -79.3494, phone: '(416) 555-0124', hours: 'Daily 9am–11pm',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm'],
  },
  {
    id: 'on-mississauga', name: 'Value Buds — Mississauga', retailer: 'Value Buds', type: 'retail',
    address: '3105 Dundas Street West', city: 'Mississauga', province: 'ON', postal: 'L5L 3R8',
    lat: 43.5460, lng: -79.7113, phone: '(905) 555-0131', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'on-ottawa', name: 'Superette — ByWard Market', retailer: 'Superette', type: 'retail',
    address: '52 William Street', city: 'Ottawa', province: 'ON', postal: 'K1N 6Z9',
    lat: 45.4283, lng: -75.6925, phone: '(613) 555-0156', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm', 'CBD Oral Spray'],
  },
  {
    id: 'on-hamilton', name: 'Canna Cabana — Hamilton', retailer: 'Canna Cabana', type: 'retail',
    address: '1119 Fennell Avenue East', city: 'Hamilton', province: 'ON', postal: 'L8T 1S2',
    lat: 43.2306, lng: -79.8260, phone: '(905) 555-0167', hours: 'Daily 9am–10pm',
    products: ['CBD Bath Bombs'],
  },
  {
    id: 'on-london', name: 'Fire & Flower — London', retailer: 'Fire & Flower', type: 'retail',
    address: '1166 Wonderland Road North', city: 'London', province: 'ON', postal: 'N6G 2S2',
    lat: 43.0150, lng: -81.3270, phone: '(519) 555-0179', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },

  // ---- Alberta retail -----------------------------------------------------
  {
    id: 'ab-calgary-17ave', name: 'Canna Cabana — 17th Ave', retailer: 'Canna Cabana', type: 'retail',
    address: '1410 17 Avenue SW', city: 'Calgary', province: 'AB', postal: 'T2T 0C3',
    lat: 51.0376, lng: -114.0958, phone: '(403) 555-0102', hours: 'Daily 9am–11pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'ab-calgary-nova', name: 'Nova Cannabis — Beltline', retailer: 'Nova Cannabis', type: 'retail',
    address: '1117 1 Street SW', city: 'Calgary', province: 'AB', postal: 'T2R 0T9',
    lat: 51.0418, lng: -114.0699, phone: '(403) 555-0119', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm'],
  },
  {
    id: 'ab-edmonton-whyte', name: 'Value Buds — Whyte Ave', retailer: 'Value Buds', type: 'retail',
    address: '10324 82 Avenue NW', city: 'Edmonton', province: 'AB', postal: 'T6E 1Z8',
    lat: 53.5183, lng: -113.4929, phone: '(780) 555-0148', hours: 'Daily 10am–11pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'ab-red-deer', name: 'Canna Cabana — Red Deer', retailer: 'Canna Cabana', type: 'retail',
    address: '5250 22 Street', city: 'Red Deer', province: 'AB', postal: 'T4R 2T4',
    lat: 52.2462, lng: -113.7906, phone: '(403) 555-0153', hours: 'Daily 9am–10pm',
    products: ['CBD Bath Bombs'],
  },

  // ---- British Columbia retail -------------------------------------------
  {
    id: 'bc-vancouver-bccs', name: 'BC Cannabis Store — Cambie', retailer: 'BC Cannabis Stores', type: 'retail',
    address: '3308 Cambie Street', city: 'Vancouver', province: 'BC', postal: 'V5Z 2W5',
    lat: 49.2519, lng: -123.1153, phone: '(604) 555-0127', hours: 'Daily 10am–9pm',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm'],
  },
  {
    id: 'bc-victoria', name: 'BC Cannabis Store — Victoria', retailer: 'BC Cannabis Stores', type: 'retail',
    address: '3110 Blanshard Street', city: 'Victoria', province: 'BC', postal: 'V8X 1W8',
    lat: 48.4490, lng: -123.3656, phone: '(250) 555-0138', hours: 'Daily 10am–9pm',
    products: ['CBD Bath Bombs'],
  },
  {
    id: 'bc-kelowna', name: 'Spiritleaf — Kelowna', retailer: 'Spiritleaf', type: 'retail',
    address: '1980 Cooper Road', city: 'Kelowna', province: 'BC', postal: 'V1Y 8K5',
    lat: 49.8857, lng: -119.4640, phone: '(250) 555-0144', hours: 'Daily 10am–9pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },

  // ---- Manitoba retail ----------------------------------------------------
  {
    id: 'mb-winnipeg-delta9', name: 'Delta 9 Cannabis — Osborne', retailer: 'Delta 9', type: 'retail',
    address: '827 Dakota Street', city: 'Winnipeg', province: 'MB', postal: 'R2M 5M3',
    lat: 49.8398, lng: -97.1267, phone: '(204) 555-0115', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'mb-winnipeg-tokyo', name: 'Tokyo Smoke — Winnipeg', retailer: 'Tokyo Smoke', type: 'retail',
    address: '1485 Portage Avenue', city: 'Winnipeg', province: 'MB', postal: 'R3G 0W4',
    lat: 49.8826, lng: -97.1903, phone: '(204) 555-0162', hours: 'Daily 10am–10pm',
    products: ['CBD Bath Bombs', 'Pain & Healing Balm'],
  },
  {
    id: 'mb-brandon', name: 'Meta Cannabis Co. — Brandon', retailer: 'Meta Cannabis', type: 'retail',
    address: '1300 18 Street', city: 'Brandon', province: 'MB', postal: 'R7A 5C5',
    lat: 49.8345, lng: -99.9577, phone: '(204) 555-0177', hours: 'Daily 10am–9pm',
    products: ['CBD Bath Bombs'],
  },

  // ---- Nova Scotia retail -------------------------------------------------
  {
    id: 'ns-halifax', name: 'NSLC Cannabis — Clyde Street', retailer: 'NSLC Cannabis', type: 'retail',
    address: '5435 Clyde Street', city: 'Halifax', province: 'NS', postal: 'B3J 0A2',
    lat: 44.6435, lng: -63.5793, phone: '(902) 555-0109', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray', 'Pain & Healing Balm'],
  },
  {
    id: 'ns-dartmouth', name: 'NSLC Cannabis — Portland Street', retailer: 'NSLC Cannabis', type: 'retail',
    address: '650 Portland Street', city: 'Dartmouth', province: 'NS', postal: 'B2W 6A3',
    lat: 44.6709, lng: -63.5430, phone: '(902) 555-0136', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs', 'CBD Oral Spray'],
  },
  {
    id: 'ns-sydney', name: 'NSLC Cannabis — Sydney', retailer: 'NSLC Cannabis', type: 'retail',
    address: '450 Grand Lake Road', city: 'Sydney', province: 'NS', postal: 'B1P 5T9',
    lat: 46.1454, lng: -60.1856, phone: '(902) 555-0181', hours: 'Mon–Sat 10am–9pm · Sun 12–6pm',
    products: ['CBD Bath Bombs'],
  },
]
