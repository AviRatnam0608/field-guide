import { Sighting, UserStats } from './types';

export const userSightings: Sighting[] = [
  {
    id: 'u1',
    commonName: 'Raccoon',
    scientificName: 'Procyon lotor',
    imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=200&h=200',
    location: { city: 'New York', neighborhood: 'Alley 4, Main St' },
    timeAgo: '10m ago',
    observer: 'ANIL',
    behavior: 'FORAGING',
    confidence: 'HIGH',
  },
  {
    id: 'u2',
    commonName: 'Red-tailed Hawk',
    scientificName: 'Buteo jamaicensis',
    imageUrl: 'https://images.unsplash.com/photo-1615591386786-90cb8c049448?auto=format&fit=crop&q=80&w=200&h=200',
    location: { city: 'New York', neighborhood: 'Water Tower, 5th' },
    timeAgo: '2h ago',
    observer: 'CIGNOL',
    behavior: 'ROOSTING',
    confidence: 'MED',
  },
  {
    id: 'u3',
    commonName: 'Eastern Gray Squirrel',
    scientificName: 'Sciurus carolinensis',
    imageUrl: 'https://images.unsplash.com/photo-1507664426210-607246ec39d1?auto=format&fit=crop&q=80&w=200&h=200',
    location: { city: 'New York', neighborhood: 'Elm Park, 3rd' },
    timeAgo: '4h ago',
    observer: 'MIKA',
    behavior: 'NESTING',
    confidence: 'HIGH',
  },
  {
    id: 'u4',
    commonName: 'Virginia Opossum',
    scientificName: 'Didelphis virginiana',
    imageUrl: 'https://images.unsplash.com/photo-1589330960578-1a5592fc6f2f?auto=format&fit=crop&q=80&w=200&h=200',
    location: { city: 'New York', neighborhood: 'Backyard, Oak Ln' },
    timeAgo: '6h ago',
    observer: 'PRIYA',
    behavior: 'NOCTURNAL',
    confidence: 'MED',
  },
];

export const userStats: UserStats = {
  totalLogs: 142,
  activeObservers: 12,
  mostSpotted: 'E. GRAY SQUIRREL',
};
