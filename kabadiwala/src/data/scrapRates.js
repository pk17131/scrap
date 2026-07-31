export const scrapCategories = [
  {
    id: 'paper',
    name: 'Paper & Cardboard',
    unit: 'kg',
    items: [
      { label: 'Newspaper', rate: 12 },
      { label: 'Cardboard / Carton', rate: 8 },
      { label: 'Old Books / Magazines', rate: 6 },
      { label: 'Mixed Office Paper', rate: 5 },
    ],
    ticketNo: 'PB-01',
  },
  {
    id: 'metal',
    name: 'Metal Scrap',
    unit: 'kg',
    items: [
      { label: 'Iron / Steel', rate: 28 },
      { label: 'Copper', rate: 620 },
      { label: 'Brass', rate: 380 },
      { label: 'Aluminium', rate: 145 },
    ],
    ticketNo: 'MT-02',
  },
  {
    id: 'plastic',
    name: 'Plastic',
    unit: 'kg',
    items: [
      { label: 'PET Bottles', rate: 12 },
      { label: 'Hard Plastic (Buckets, Chairs)', rate: 9 },
      { label: 'Plastic Carry Bags', rate: 5 },
      { label: 'PVC Pipes', rate: 10 },
    ],
    ticketNo: 'PL-03',
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    unit: 'piece / kg',
    items: [
      { label: 'Old Laptop', rate: 350 },
      { label: 'Desktop CPU', rate: 220 },
      { label: 'CRT / LED TV', rate: 180 },
      { label: 'Mobile Phone (non-working)', rate: 60 },
    ],
    ticketNo: 'EW-04',
  },
  {
    id: 'appliances',
    name: 'Home Appliances',
    unit: 'piece',
    items: [
      { label: 'Refrigerator', rate: 900 },
      { label: 'Washing Machine', rate: 750 },
      { label: 'Air Conditioner', rate: 1200 },
      { label: 'Microwave Oven', rate: 250 },
    ],
    ticketNo: 'AP-05',
  },
  {
    id: 'glass',
    name: 'Glass & Others',
    unit: 'kg',
    items: [
      { label: 'Glass Bottles', rate: 2 },
      { label: 'Broken Glass', rate: 1 },
      { label: 'Old Clothes', rate: 6 },
      { label: 'Rubber / Tyres', rate: 8 },
    ],
    ticketNo: 'GL-06',
  },
]
