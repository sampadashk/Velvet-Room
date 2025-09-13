export type MenuItem = {
  name: string;
  description: string;
  price: string;
  imageId: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    name: "Appetizers",
    items: [
      {
        name: "Sizzling Garlic Shrimp",
        description: "Pan-seared shrimp in a garlic and white wine sauce, served with crusty bread.",
        price: "$16",
        imageId: "appetizer-1",
      },
      {
        name: "Velvet Bruschetta",
        description: "Toasted artisan bread topped with roasted tomatoes, basil, garlic, and a balsamic glaze.",
        price: "$12",
        imageId: "appetizer-2",
      },
    ],
  },
  {
    name: "Main Courses",
    items: [
      {
        name: "Flame-Grilled Ribeye",
        description: "A 12oz ribeye steak, grilled to perfection, served with asparagus and mashed potatoes.",
        price: "$38",
        imageId: "main-2",
      },
      {
        name: "Cedar Plank Salmon",
        description: "Fresh Atlantic salmon roasted on a cedar plank, with a dill and lemon marinade.",
        price: "$29",
        imageId: "main-1",
      },
    ],
  },
  {
    name: "Desserts",
    items: [
      {
        name: "Molten Chocolate Lava Cake",
        description: "Warm chocolate cake with a gooey center, served with vanilla bean ice cream.",
        price: "$11",
        imageId: "dessert-1",
      },
      {
        name: "Golden Cheesecake",
        description: "Classic New York cheesecake with a graham cracker crust and a berry coulis.",
        price: "$10",
        imageId: "dessert-2",
      },
    ],
  },
  {
    name: "Drinks",
    items: [
      {
        name: "House Burgundy",
        description: "A glass of our finest selection of rich, full-bodied red wine.",
        price: "$14",
        imageId: "drink-1",
      },
      {
        name: "Velvet Old Fashioned",
        description: "A classic cocktail with a smoky twist, featuring premium bourbon and a hint of orange.",
        price: "$15",
        imageId: "drink-2",
      },
    ],
  },
];

export const contactInfo = {
  address: "123 Gourmet Lane, Foodie City, FC 98765",
  phone: "(123) 456-7890",
  email: "contact@velvetroom.com",
};
