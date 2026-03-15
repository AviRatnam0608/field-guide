import { Sighting } from './types';

export const cityName = 'New York City';

export const citySightings: Sighting[] = [
  {
    id: '1',
    commonName: 'Red-tailed Hawk in canopy.',
    scientificName: 'Buteo jamaicensis',
    imageUrl: 'https://images.unsplash.com/photo-1611082590747-d58da00d9869?q=80&w=600&auto=format&fit=crop',
    location: { city: 'New York', neighborhood: 'Central Park · Ramble' },
    timeAgo: '1h ago',
    observer: '@birdwatcher',
    isFeatured: true,
  },
  {
    id: '2',
    commonName: 'Urban Raccoon',
    scientificName: 'Procyon lotor',
    imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop',
    location: { city: 'New York', neighborhood: 'Alleyway · Brooklyn' },
    timeAgo: '2h ago',
    observer: '@citizennat',
    note: 'Verified by @citizennat',
  },
  {
    id: '3',
    commonName: 'Eastern Gray',
    scientificName: 'Sciurus carolinensis',
    imageUrl: 'https://images.unsplash.com/photo-1507664426210-607246ec39d1?q=80&w=400&auto=format&fit=crop',
    location: { city: 'New York', neighborhood: 'Prospect Park' },
    timeAgo: '3h ago',
    observer: '@parkgoer',
    note: 'Foraging behavior noted',
  },
  {
    id: '4',
    commonName: 'Virginia Opossum',
    scientificName: 'Didelphis virginiana',
    imageUrl: 'https://images.unsplash.com/photo-1589330960578-1a5592fc6f2f?q=80&w=400&auto=format&fit=crop',
    location: { city: 'New York', neighborhood: 'Backyard · Queens' },
    timeAgo: '5h ago',
    observer: '@nightowl',
    note: 'Nighttime sighting',
  },
  {
    id: '5',
    commonName: 'Rock Dove',
    scientificName: 'Columba livia',
    imageUrl: 'https://images.unsplash.com/photo-1550853024-fae8cd4be47f?q=80&w=400&auto=format&fit=crop',
    location: { city: 'New York', neighborhood: 'Washington Sq' },
    timeAgo: '5h ago',
    observer: '@urbanbird',
    note: 'Flock gathering',
  },
];
