export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  isBestseller?: boolean;
  isNew?: boolean;
  dietary?: ('veg' | 'non-veg')[];
}

export type ViewState = 'home' | 'menu' | 'reserve';
