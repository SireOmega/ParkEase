import type {
  ParkingSpace,
  Booking,
  ProviderStats,
  ActivityItem,
  MonthlyEarningPoint,
  DailyEarningBar,
  ParkEaseStoreState,
  Coordinates,
} from '../types/parkease';

export const BENGALURU_CENTER: Coordinates = {
  lat: 12.9716,
  lng: 77.5946,
};

// Static SVG illustration presets served from public/presets/ (100% offline, self-contained)
export const DRIVEWAY_PRESETS = [
  {
    id: 'preset-green-view',
    title: 'Covered Garden Porch',
    imageUrl: '/presets/covered-garden-porch.svg',
  },
  {
    id: 'preset-indiranagar-driveway',
    title: 'Gated Driveway',
    imageUrl: '/presets/gated-driveway.svg',
  },
  {
    id: 'preset-koramangala-bay',
    title: 'Covered Basement Bay',
    imageUrl: '/presets/covered-basement-bay.svg',
  },
  {
    id: 'preset-jayanagar-porch',
    title: 'Residential Carport',
    imageUrl: '/presets/residential-carport.svg',
  },
] as const;

export const SEED_SPACES: readonly ParkingSpace[] = [
  {
    id: 's1',
    title: 'Green View Parking',
    address: 'No. 14, Lavelle Road, Shanthala Nagar, Bengaluru, Karnataka 560001',
    coordinates: {
      lat: 12.973827,
      lng: 77.596885,
    },
    distanceMeters: 350,
    walkMinutes: 5,
    dimensionsFt: {
      length: 15,
      width: 10,
    },
    supportedVehicles: ['Car', 'Scooty'],
    hourlyRateInr: 30,
    rating: 4.5,
    reviewCount: 120,
    imageUrl: DRIVEWAY_PRESETS[0].imageUrl,
    availabilityWindow: '07:00 AM – 10:00 PM',
    isActive: true,
  },
  {
    id: 's2',
    title: 'Indiranagar 5th Cross Driveway',
    address: '5th Cross, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
    coordinates: {
      lat: 12.975099,
      lng: 77.591009,
    },
    distanceMeters: 550,
    walkMinutes: 7,
    dimensionsFt: {
      length: 10,
      width: 6,
    },
    supportedVehicles: ['Scooty', 'Bike'],
    hourlyRateInr: 15,
    rating: 4.7,
    reviewCount: 64,
    imageUrl: DRIVEWAY_PRESETS[1].imageUrl,
    availabilityWindow: '06:00 AM – 11:00 PM',
    isActive: true,
  },
  {
    id: 's3',
    title: 'Koramangala Apartment Bay',
    address: '4th Block, 80 Feet Road, Koramangala, Bengaluru, Karnataka 560034',
    coordinates: {
      lat: 12.966191,
      lng: 77.600149,
    },
    distanceMeters: 850,
    walkMinutes: 11,
    dimensionsFt: {
      length: 18,
      width: 11,
    },
    supportedVehicles: ['Car', 'Scooty'],
    hourlyRateInr: 45,
    rating: 4.6,
    reviewCount: 92,
    imageUrl: DRIVEWAY_PRESETS[2].imageUrl,
    availabilityWindow: '24 Hours',
    isActive: true,
  },
  {
    id: 's4',
    title: 'Jayanagar Covered Porch',
    address: '3rd Block, 11th Main, Jayanagar, Bengaluru, Karnataka 560011',
    coordinates: {
      lat: 12.964601,
      lng: 77.587419,
    },
    distanceMeters: 1100,
    walkMinutes: 14,
    dimensionsFt: {
      length: 14,
      width: 9,
    },
    supportedVehicles: ['Car', 'Scooty'],
    hourlyRateInr: 25,
    rating: 4.4,
    reviewCount: 41,
    imageUrl: DRIVEWAY_PRESETS[3].imageUrl,
    availabilityWindow: '08:00 AM – 09:00 PM',
    isActive: true,
  },
];

export const SEED_BOOKINGS: readonly Booking[] = [
  // Provider pending requests (appear on Provider Dashboard and Manage Bookings)
  {
    id: 'REQ-001',
    spaceId: 's1',
    spaceTitle: 'Car Booking Request',
    vehicleType: 'Car',
    durationHours: 2,
    totalPriceInr: 80,
    scheduleLabel: 'Today, 3:30 PM – 5:30 PM',
    requestedAtLabel: '3:20 PM',
    status: 'Pending',
  },
  {
    id: 'REQ-002',
    spaceId: 's2',
    spaceTitle: 'Scooty Booking',
    vehicleType: 'Scooty',
    durationHours: 1,
    totalPriceInr: 15,
    scheduleLabel: 'Tomorrow, 10:00 AM – 11:00 AM',
    requestedAtLabel: 'Tomorrow, 10 AM',
    status: 'Pending',
  },
  // Seeker past completed bookings (appear in Seeker's "Past" tab)
  {
    id: 'PAST-001',
    spaceId: 's2',
    spaceTitle: 'Indiranagar 5th Cross Driveway',
    vehicleType: 'Scooty',
    durationHours: 2,
    totalPriceInr: 30,
    scheduleLabel: 'Yesterday, 2:00 PM – 4:00 PM',
    requestedAtLabel: 'Yesterday',
    status: 'Completed',
  },
  {
    id: 'PAST-002',
    spaceId: 's1',
    spaceTitle: 'Green View Parking',
    vehicleType: 'Car',
    durationHours: 3,
    totalPriceInr: 90,
    scheduleLabel: '3 days ago, 11:00 AM – 2:00 PM',
    requestedAtLabel: '3 days ago',
    status: 'Completed',
  },
];

export const SEED_SEEKER_BOOKING_IDS: readonly string[] = ['PAST-001', 'PAST-002'];

export const SEED_PROVIDER_STATS: ProviderStats = {
  totalBookings: 12,
  totalEarningsInr: 4800,
  upcomingCount: 3,
  growthBadge: '↑ 20%',
};

export const SEED_RECENT_ACTIVITY: readonly ActivityItem[] = [
  {
    id: 'act-1',
    text: '+ ₹80 • 2 hrs ago',
    timestampLabel: '2 hrs ago',
  },
  {
    id: 'act-2',
    text: '+ ₹40 • 1 day ago',
    timestampLabel: '1 day ago',
  },
];

export const SEED_MONTHLY_EARNINGS: readonly MonthlyEarningPoint[] = [
  { month: 'Aug', amount: 2400 },
  { month: 'Sep', amount: 3100 },
  { month: 'Oct', amount: 3600 },
  { month: 'Nov', amount: 4000 },
  { month: 'Dec', amount: 4800 },
];

export const SEED_DAILY_EARNINGS: readonly DailyEarningBar[] = [
  { label: 'Aug 1', amount: 1200 },
  { label: 'Aug 15', amount: 1800 },
  { label: 'Aug 31', amount: 1800 },
];

export const INITIAL_STORE_STATE: ParkEaseStoreState = {
  spaces: SEED_SPACES,
  bookings: SEED_BOOKINGS,
  seekerBookingIds: SEED_SEEKER_BOOKING_IDS,
  favoriteSpaceIds: ['s1'],
  providerStats: SEED_PROVIDER_STATS,
  recentActivity: SEED_RECENT_ACTIVITY,
  monthlyEarnings: SEED_MONTHLY_EARNINGS,
  dailyEarnings: SEED_DAILY_EARNINGS,
  bookingCounter: 2510247, // First generated booking will be #PE2510247
};
