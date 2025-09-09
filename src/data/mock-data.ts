import type { CivicData } from '@/types';

// Using a simplified version of a corrected address as keys.
// The AI will normalize user input to these formats.
export const civicDataByAddress: Record<string, Omit<CivicData, 'address'>> = {
  "123 Main St, Anytown, CA 90210": {
    pollingPlace: {
      name: "Anytown Community Center",
      address: "100 Central Plaza, Anytown, CA 90210",
      hours: "7:00 AM - 8:00 PM",
    },
    representatives: [
      {
        name: "Jane Doe",
        position: "Mayor",
        bio: "Jane Doe has served as the Mayor of Anytown for two terms, focusing on sustainable urban development and community engagement. Her recent initiatives include the 'Green Anytown' project, which expanded public parks and promoted renewable energy sources.",
        icon: "Landmark",
      },
      {
        name: "John Smith",
        position: "City Councilor, District 1",
        bio: "John Smith is a first-term city councilor representing District 1. A former small business owner, he champions fiscal responsibility and supports local entrepreneurs. He has been a vocal advocate for reducing bureaucratic red tape for new businesses.",
        icon: "User",
      },
    ],
  },
  "456 Oak Ave, Someplace, TX 75001": {
    pollingPlace: {
      name: "Someplace High School",
      address: "200 Longhorn Drive, Someplace, TX 75001",
      hours: "7:00 AM - 7:00 PM",
    },
    representatives: [
      {
        name: "Robert Johnson",
        position: "Mayor",
        bio: "Mayor Robert Johnson is a decorated veteran and community leader, now in his third year as mayor. His administration has prioritized public safety, infrastructure improvements, and has recently overseen the modernization of the city's water treatment facilities.",
        icon: "Landmark",
      },
      {
        name: "Maria Garcia",
        position: "City Councilor, At-Large",
        bio: "Maria Garcia is a lifelong educator and advocate for children's welfare. As an at-large councilor, she has worked to improve public schools, expand after-school programs, and increase funding for libraries and community arts.",
        icon: "User",
      },
      {
        name: "David Chen",
        position: "County Commissioner",
        bio: "David Chen brings a background in finance and economics to the County Commissioner's office. He is focused on long-term strategic planning for the county, including managing the budget, attracting new industries, and ensuring sustainable growth for future generations.",
        icon: "Briefcase",
      },
    ],
  },
};

export function findDataForAddress(address: string): CivicData | null {
  const data = civicDataByAddress[address];
  return data ? { ...data, address } : null;
}
