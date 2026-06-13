import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Emerald Spinach Consommé',
    price: 450,
    description: 'A velvety infusion of garden-fresh spinach, tempered with burnt garlic and finished with a swirl of organic truffle cream. Served with artisanal sourdough crisps.',
    category: 'Veg Starters',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLu2NoohqGv3tIQ2J6ut2Mq-eEp8EPErEBBuEGaPWDWMTvRyMOhi6oxkjYyuRTe6bxYctXyGEXVwd6ejcn-y6qWrZe0QGlPe0A0a6X6BViVoOM81Z4HCSRVA_O3Yn8OTTFfbet-UTXEn2lhM94m0aZFPUzXHUQ5csfLBHJ450U9WebuH-rGopKFXZDfD3AnQOTmJ_EQRq2lNp3QWIWa_5XdC8mdwUW3VU5VWsByklq807UdAGzM00XTDFoQ',
    isBestseller: true,
    dietary: ['veg']
  },
  {
    id: 'm2',
    name: 'Tandoori Malai Broccoli',
    price: 525,
    description: 'Char-grilled broccoli florets marinated in a creamy yogurt and saffron blend, served with mint foam.',
    category: 'Veg Starters',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsx-a36VvDw67AmiPhy7BVdggvI9Zyqjipc2GaDOZQ9KxpK_Qth4X0By0iiSG9V2Y8TKnm_RehjoXj0n3UYzHzutwRnaOFytR6AkETlNZ6CgM27wctM2mpuTAWejsgxlWgY-onHVP3CLN8NIlBBkwAp197GuZ5DFqkbaBrH7UTvYXNflEKsC4gUfB3OHXHHmvXv-GekL5k5_Orr22HTHv9jVhXLuI94uiYOaOzQLfoZ5yTAOPRIZMkZ9w',
    dietary: ['veg']
  },
  {
    id: 'm3',
    name: 'Signature Nihari Lamb',
    price: 895,
    description: '12-hour slow-cooked tender lamb shanks in a secret spice blend, garnished with ginger juliennes.',
    category: 'Main Course',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxlH3P-qd4CUD_yPsaRrPk8n1OJkvYmLqbgI0o2tWFqllgsK5bFhr_lq7McQlz3qyz3a3HZx3E3X-PrcjN7CF2K31wzavdscjZgDD7Y_XdyIJzDKrV6F3-jqUXB4-nRV1p2ij0H_8o9uqP1JHCsGbqIAyLjssLPwKbNRSS4mQT6yBY59mWP0Ozh-rrrBY9OP0S5jR-8z-K0WPP_GsHU6EN6U8cY98Y6NsQZUs3C9j9pT0lnkFZG5FGkgAB_ebASTBIcM9LYpBAel8',
    dietary: ['non-veg']
  },
  {
    id: 'm4',
    name: 'Twilight Haze',
    price: 375,
    description: 'A mystical blend of butterfly pea flower, lychee nectar, and elderflower syrup with a cloud of lavender smoke.',
    category: 'Mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNIlNk_BRkt0LYyU1R7XafajP684qnJ8xpIhdCk08dHYgOJM6kHcEqVUZKuzpuy1dTDMv644FQlP15Z7xboR8ZSV4MwWmZfZx8FqkeFd-MTm4H4XmAr6KdPYy3ng99lfh-zUXVGCER55iAmf9rEGT2i3jb8h0PaYbcXb-jbKJtKt9WoLjiKGYCi8m7VeZX6K24QcjiUlhGYrNKSw4RlFAnYm3yJpQqDIoPf51jzE5lEShifU5NXvnL_xWJcvwwvfTnjC9OLCiqY5o',
    isNew: true,
    dietary: ['veg']
  },
  {
    id: 'm5',
    name: 'Wild Burrata & Truffle Flatbread',
    price: 745,
    description: 'Artisanal flatbread topped with creamy Italian burrata, shaved black truffles, and wild arugula drizzled with 12-year aged balsamic.',
    category: 'Main Course',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEgS_mA4q8GMVAiEpcPBJXNUBQjRpHAQGV5ikLOBUjnqqvDgsWx6KyrZX1qVW7VY9pO8_l4sMxul1krf24bzk7YEuhhyufW4jZcJBJ44LAukyVgic8ys-B_JbyQcZ4RLVZNB3Go9TzbFHw30THctuJQk-yZoJxKY-9byYrdAso0ma1pCPBUagGQnPPnOH0hhtijXglxTdXbtyjOwhyuU57JM6z8ZlmTue6Bz3NofRdiIBqwmPqKse4qijNqQfrBgPKNJ5biLkYEjA',
    dietary: ['veg']
  }
];

export const CATEGORIES = ['All', 'Veg Starters', 'Non-Veg', 'Main Course', 'Mocktails', 'Desserts'];
