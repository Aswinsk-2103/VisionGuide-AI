// lib/mockData.ts
export const MOCK_OBJECTS = [
  { id: 1, name: 'Person', confidence: 94.2, distance: '2.3m', direction: 'Ahead', bbox: { x: 120, y: 80, w: 160, h: 240 }, color: '#ef4444' },
  { id: 2, name: 'Car', confidence: 89.7, distance: '4.1m', direction: 'Left', bbox: { x: 20, y: 160, w: 200, h: 120 }, color: '#f97316' },
  { id: 3, name: 'Stop Sign', confidence: 97.1, distance: '6.8m', direction: 'Right', bbox: { x: 380, y: 60, w: 80, h: 100 }, color: '#3b82f6' },
  { id: 4, name: 'Dog', confidence: 82.4, distance: '1.5m', direction: 'Right', bbox: { x: 320, y: 200, w: 120, h: 100 }, color: '#8b5cf6' },
]

export const MOCK_SCENES = [
  "You are standing on a busy sidewalk. A parked car is approximately three meters ahead on your right. A pedestrian is walking from right to left at about two meters distance. The entrance to a grocery store is slightly ahead on your left with an automatic sliding door. The sidewalk appears clear for straight walking.",
  "You are in an indoor corridor. The hallway extends about fifteen meters ahead. There are two doors on your left side. A person is standing near a water fountain on the right, approximately four meters away. The floor is smooth and level.",
  "You are at a road crossing. The traffic light ahead shows red. There are vehicles stopped on both sides of the road. The pedestrian crossing signal is currently red. A bus stop is visible about ten meters to your right.",
  "You are in what appears to be a kitchen. A dining table is about one meter ahead with four chairs around it. Counter tops are on your left and right. The refrigerator is approximately three meters ahead on the right side.",
]

export const MOCK_OCR_TEXT = [
  {
    type: 'Medicine Label',
    text: 'PARACETAMOL TABLETS IP 500mg\n\nDosage: Adults - 1 to 2 tablets every 4 to 6 hours as needed\nMaximum: 8 tablets in 24 hours\n\nWarning: Do not exceed recommended dose\nKeep out of reach of children\nStore below 30°C\n\nManufactured by: ABC Pharma Ltd\nBatch No: P2024-0891\nMfg Date: Jan 2024  Exp Date: Dec 2026',
  },
  {
    type: 'Restaurant Menu',
    text: 'SPECIAL OF THE DAY\n\nStarter:\nVeg Spring Rolls - ₹120\nPaneer Tikka - ₹180\nSoup of the Day - ₹90\n\nMain Course:\nDal Makhani - ₹160\nPalak Paneer - ₹175\nChicken Curry - ₹220\nSteamed Rice - ₹80\n\nDessert:\nGulab Jamun - ₹90\nRasgulla - ₹85\n\nAll prices inclusive of taxes',
  },
  {
    type: 'Document',
    text: 'ELECTRICITY BILL\n\nCustomer Name: Rajesh Kumar\nAccount Number: MH-2024-78901\nBilling Period: July 2024\n\nUnits Consumed: 245 kWh\nRate: ₹6.50 per unit\n\nCurrent Charges: ₹1,592\nFixed Charges: ₹150\nTaxes: ₹174\n\nTotal Amount Due: ₹1,916\nDue Date: 25 August 2024',
  },
]

export const MOCK_FACES = [
  { id: 1, name: 'Mother', relation: 'Family', avatar: 'M', color: '#ec4899', lastSeen: '2 hours ago' },
  { id: 2, name: 'Father', relation: 'Family', avatar: 'F', color: '#3b82f6', lastSeen: 'Yesterday' },
  { id: 3, name: 'Priya', relation: 'Friend', avatar: 'P', color: '#8b5cf6', lastSeen: '3 days ago' },
  { id: 4, name: 'Dr. Sharma', relation: 'Doctor', avatar: 'D', color: '#10b981', lastSeen: 'Last week' },
  { id: 5, name: 'Rohan', relation: 'Friend', avatar: 'R', color: '#f59e0b', lastSeen: '5 days ago' },
]

export const MOCK_MEDICINES = [
  { id: 1, name: 'Paracetamol', dosage: '500mg', time: '08:00', frequency: 'Daily', taken: true, color: '#3b82f6' },
  { id: 2, name: 'Metformin', dosage: '1000mg', time: '13:00', frequency: 'Daily', taken: false, color: '#10b981' },
  { id: 3, name: 'Amlodipine', dosage: '5mg', time: '20:00', frequency: 'Daily', taken: false, color: '#8b5cf6' },
  { id: 4, name: 'Vitamin D3', dosage: '60000IU', time: 'Sunday', frequency: 'Weekly', taken: false, color: '#f59e0b' },
]

export const MOCK_EMERGENCY_CONTACTS = [
  { id: 1, name: 'Mother', phone: '+91 98765 43210', relation: 'Family', avatar: 'M' },
  { id: 2, name: 'Father', phone: '+91 87654 32109', relation: 'Family', avatar: 'F' },
  { id: 3, name: 'Dr. Sharma', phone: '+91 76543 21098', relation: 'Doctor', avatar: 'D' },
]

export const MOCK_NEARBY_PLACES = {
  hospital: [
    { id: 1, name: 'Apollo Hospital', distance: '0.8 km', direction: 'North', phone: '+91-44-28296000', open: true, rating: 4.5 },
    { id: 2, name: 'AIIMS Delhi', distance: '1.2 km', direction: 'East', phone: '+91-11-26588500', open: true, rating: 4.7 },
    { id: 3, name: 'Fortis Hospital', distance: '2.1 km', direction: 'South', phone: '+91-11-46921021', open: true, rating: 4.3 },
  ],
  police: [
    { id: 1, name: 'Central Police Station', distance: '0.5 km', direction: 'West', phone: '100', open: true, rating: 4.0 },
    { id: 2, name: 'Traffic Control Room', distance: '1.0 km', direction: 'North', phone: '1095', open: true, rating: 3.8 },
  ],
  bus: [
    { id: 1, name: 'Bus Stop - MG Road', distance: '0.2 km', direction: 'Ahead', phone: null, open: true, rating: null },
    { id: 2, name: 'Bus Stop - Park Street', distance: '0.4 km', direction: 'Right', phone: null, open: true, rating: null },
    { id: 3, name: 'Metro Station', distance: '0.6 km', direction: 'Left', phone: null, open: true, rating: 4.6 },
  ],
  pharmacy: [
    { id: 1, name: 'MedPlus Pharmacy', distance: '0.3 km', direction: 'Right', phone: '+91-40-30951000', open: true, rating: 4.2 },
    { id: 2, name: 'Apollo Pharmacy', distance: '0.7 km', direction: 'North', phone: '1860-500-0101', open: false, rating: 4.4 },
  ],
  atm: [
    { id: 1, name: 'SBI ATM', distance: '0.1 km', direction: 'Left', phone: null, open: true, rating: null },
    { id: 2, name: 'HDFC ATM', distance: '0.4 km', direction: 'Ahead', phone: null, open: true, rating: null },
  ],
}

export const MOCK_SCHEDULE = [
  { time: '09:00', activity: 'Doctor Appointment', location: 'Apollo Hospital', icon: 'Hospital' },
  { time: '12:00', activity: 'Take Metformin', location: 'Home', icon: 'Pill' },
  { time: '15:00', activity: 'Call Priya', location: null, icon: 'Phone' },
  { time: '18:00', activity: 'Evening Walk', location: 'Park', icon: 'Navigation2' },
  { time: '20:00', activity: 'Take Amlodipine', location: 'Home', icon: 'Pill' },
]

export const MOCK_WEATHER = {
  temp: 28,
  condition: 'Partly Cloudy',
  humidity: 72,
  wind: '12 km/h',
  feelsLike: 31,
  icon: '⛅',
}

export function getRandomScene(): string {
  return MOCK_SCENES[Math.floor(Math.random() * MOCK_SCENES.length)]
}

export function getRandomOCR() {
  return MOCK_OCR_TEXT[Math.floor(Math.random() * MOCK_OCR_TEXT.length)]
}
