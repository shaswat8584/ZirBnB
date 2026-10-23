const data = [
  {
    title: "Luxury Beach Villa",
    description:
      "A beautiful luxury villa with a stunning view of the beach and private access to the shore.",
    image: {
      filename: "beach-villa",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
    },
    price: 4500,
    location: "Goa",
    country: "India",
  },

  {
    title: "Mountain Retreat",
    description:
      "A peaceful wooden cottage surrounded by snow-covered mountains and pine trees.",
    image: {
      filename: "mountain-retreat",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800",
    },
    price: 3200,
    location: "Manali",
    country: "India",
  },

  {
    title: "Modern City Apartment",
    description:
      "A stylish modern apartment located close to the major attractions of the city.",
    image: {
      filename: "city-apartment",
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    },
    price: 2800,
    location: "Mumbai",
    country: "India",
  },

  {
    title: "Cozy Forest Cabin",
    description:
      "A cozy wooden cabin surrounded by dense forests, perfect for a peaceful getaway.",
    image: {
      filename: "forest-cabin",
      url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800",
    },
    price: 3800,
    location: "Shimla",
    country: "India",
  },

  {
    title: "Luxury Pool House",
    description:
      "A spacious luxury house featuring a private swimming pool and beautiful interiors.",
    image: {
      filename: "pool-house",
      url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    },
    price: 6500,
    location: "Jaipur",
    country: "India",
  },

  {
    title: "Countryside Farm Stay",
    description:
      "Relax in a peaceful countryside farm surrounded by greenery and open fields.",
    image: {
      filename: "farm-stay",
      url: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800",
    },
    price: 2200,
    location: "Amritsar",
    country: "India",
  },

  {
    title: "Ocean View Apartment",
    description:
      "A comfortable apartment with a beautiful ocean view and easy access to the beach.",
    image: {
      filename: "ocean-apartment",
      url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    },
    price: 4100,
    location: "Pondicherry",
    country: "India",
  },

  {
    title: "Royal Heritage Haveli",
    description:
      "Experience traditional Indian architecture and royal hospitality in this beautiful haveli.",
    image: {
      filename: "heritage-haveli",
      url: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
    },
    price: 5200,
    location: "Udaipur",
    country: "India",
  },

  {
    title: "Snowy Mountain Chalet",
    description:
      "A warm and comfortable chalet surrounded by snow-covered mountains.",
    image: {
      filename: "snow-chalet",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800",
    },
    price: 4800,
    location: "Gulmarg",
    country: "India",
  },

  {
    title: "Riverside Cottage",
    description:
      "A peaceful cottage overlooking a beautiful river, perfect for relaxing weekends.",
    image: {
      filename: "riverside-cottage",
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
    },
    price: 3000,
    location: "Rishikesh",
    country: "India",
  },

  {
    title: "Goan Portuguese Villa",
    description:
      "A charming heritage villa combining Portuguese architecture with modern comforts.",
    image: {
      filename: "goan-villa",
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    },
    price: 5500,
    location: "North Goa",
    country: "India",
  },

  {
    title: "Desert Camp",
    description:
      "Experience the beauty of the desert with a comfortable luxury tent under the stars.",
    image: {
      filename: "desert-camp",
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
    },
    price: 3500,
    location: "Jaisalmer",
    country: "India",
  },

  {
    title: "Lake View Resort",
    description:
      "A beautiful resort overlooking a peaceful lake surrounded by mountains.",
    image: {
      filename: "lake-resort",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    },
    price: 4200,
    location: "Nainital",
    country: "India",
  },

  {
    title: "Luxury Houseboat",
    description:
      "Stay on a traditional luxury houseboat surrounded by the beautiful Kerala backwaters.",
    image: {
      filename: "kerala-houseboat",
      url: "https://images.unsplash.com/photo-1602306484220-5c6e8e3e3a0c?w=800",
    },
    price: 6000,
    location: "Alappuzha",
    country: "India",
  },

  {
    title: "Forest Treehouse",
    description:
      "A unique treehouse stay surrounded by lush green forests and wildlife.",
    image: {
      filename: "forest-treehouse",
      url: "https://images.unsplash.com/photo-1520984032042-162d526883e0?w=800",
    },
    price: 3900,
    location: "Wayanad",
    country: "India",
  },

  {
    title: "Himalayan Homestay",
    description:
      "A cozy homestay offering breathtaking views of the Himalayan mountains.",
    image: {
      filename: "himalayan-homestay",
      url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    },
    price: 2500,
    location: "Kasol",
    country: "India",
  },

  {
    title: "Beachfront Apartment",
    description:
      "A modern apartment located just a few steps away from a beautiful beach.",
    image: {
      filename: "beach-apartment",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    },
    price: 3600,
    location: "Varkala",
    country: "India",
  },

  {
    title: "Royal Palace Stay",
    description:
      "Experience royal living in a beautifully restored palace with luxurious rooms.",
    image: {
      filename: "royal-palace",
      url: "https://images.unsplash.com/photo-1582972236019-ea9c4f7d6b0d?w=800",
    },
    price: 7500,
    location: "Jodhpur",
    country: "India",
  },

  {
    title: "Tea Estate Cottage",
    description:
      "Relax in a cozy cottage surrounded by beautiful tea plantations and hills.",
    image: {
      filename: "tea-estate",
      url: "https://images.unsplash.com/photo-1545243424-0ce743321e11?w=800",
    },
    price: 3300,
    location: "Munnar",
    country: "India",
  },

  {
    title: "Modern Luxury Villa",
    description:
      "A spacious modern villa with a private garden, pool, and luxurious interiors.",
    image: {
      filename: "modern-villa",
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    },
    price: 7000,
    location: "Bengaluru",
    country: "India",
  },
];

module.exports = { data };
