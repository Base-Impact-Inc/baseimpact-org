export type Gig = {
  id: number;
  title: string;
  category: string;
  workType: string;
  location: string;
  payText: string;
  summary: string;
  details: string;
  contact: string;
  status: string;
  createdAt: string;
};

export type MarketplaceItem = {
  id: number;
  title: string;
  category: string;
  exchange: string;
  condition: string;
  location: string;
  description: string;
  details: string;
  contact: string;
  status: string;
  createdAt: string;
};

export type WorkBoard = {
  gigs: Gig[];
  items: MarketplaceItem[];
  gigsSource: 'database' | 'snapshot';
  itemsSource: 'database' | 'snapshot';
};
