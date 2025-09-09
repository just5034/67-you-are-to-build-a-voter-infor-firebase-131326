export interface Representative {
  name: string;
  position: string;
  bio: string;
  icon: string; // Name of the lucide-react icon
}

export interface PollingPlace {
  name: string;
  address: string;
  hours: string;
}

export interface CivicData {
  pollingPlace: PollingPlace;
  representatives: Representative[];
  address: string; // The address this data belongs to
}
