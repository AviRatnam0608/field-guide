export interface Sighting {
  id: string;
  commonName: string;
  scientificName: string;
  imageUrl: string;
  location: {
    city: string;
    neighborhood: string;
  };
  timeAgo: string;
  observer: string;
  behavior?: string;
  confidence?: 'HIGH' | 'MED' | 'LOW';
  isFeatured?: boolean;
  note?: string;
}

export interface UserStats {
  totalLogs: number;
  activeObservers: number;
  mostSpotted: string;
}
