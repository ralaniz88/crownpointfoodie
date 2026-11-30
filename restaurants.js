// Prelaunch candidates; verify ownership, operating status, and details before publication.
const portageSeed=[
  {
    "id": "pt-1",
    "name": "Bam Pizza Company",
    "categories": [
      "Pizza"
    ],
    "primary_category": "Pizza",
    "address": "2556 Portage Mall, Portage, IN 46368",
    "phone": "219-763-1767",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-2",
    "name": "Big Time Burgers + Brew",
    "categories": [
      "Burgers"
    ],
    "primary_category": "Burgers",
    "address": "2545 Promenade Way Suite 3, Portage, IN 46368",
    "phone": "219-841-9984",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-3",
    "name": "Cappo's",
    "categories": [
      "Italian"
    ],
    "primary_category": "Italian",
    "address": "6656 US Highway 6, Portage, IN 46368",
    "phone": "219-762-5563",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-4",
    "name": "Dari-Dip",
    "categories": [
      "Ice Cream"
    ],
    "primary_category": "Ice Cream",
    "address": "5469 Central Ave, Portage, IN 46368",
    "phone": "219-763-7002",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-5",
    "name": "El Charrito Mexican Grill",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": "6291 Central Ave, Portage, IN 46368",
    "phone": "219-841-9466",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-6",
    "name": "Meraki Greek Street Food",
    "categories": [
      "Greek"
    ],
    "primary_category": "Greek",
    "address": "3378 Willowcreek Rd, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-7",
    "name": "Moods Bar",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": "2548 Portage Mall, Portage, IN 46368",
    "phone": "219-762-7305",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-8",
    "name": "Nutrition Kitchen",
    "categories": [
      "Healthy"
    ],
    "primary_category": "Healthy",
    "address": "3100 Willowcreek Rd, Portage, IN 46368",
    "phone": "219-762-9622",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-9",
    "name": "On the Roxx / Decibels",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": "2522 Portage Mall, Portage, IN 46368",
    "phone": "219-763-7300",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-10",
    "name": "Orbar BBQ",
    "categories": [
      "BBQ"
    ],
    "primary_category": "BBQ",
    "address": "6481 Melton Rd, Portage, IN 46368",
    "phone": "219-262-0001",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-11",
    "name": "PA's Chicken Express",
    "categories": [
      "Chicken"
    ],
    "primary_category": "Chicken",
    "address": "2803 Monnier St, Portage, IN 46368",
    "phone": "219-786-1045",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-12",
    "name": "Pop's Italian Beef & Sausage",
    "categories": [
      "Sandwiches & Subs"
    ],
    "primary_category": "Sandwiches & Subs",
    "address": "6475 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-13",
    "name": "Schoop's Hamburgers",
    "categories": [
      "Burgers"
    ],
    "primary_category": "Burgers",
    "address": "3285 Willowcreek Rd, Portage, IN 46368",
    "phone": "219-763-1410",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-14",
    "name": "Super Scoops Ice Cream",
    "categories": [
      "Ice Cream"
    ],
    "primary_category": "Ice Cream",
    "address": "2556 Portage Mall, Portage, IN 46368",
    "phone": "219-763-1767",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-15",
    "name": "Teazentea",
    "categories": [
      "Boba Tea"
    ],
    "primary_category": "Boba Tea",
    "address": "6502 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-16",
    "name": "Texas Corral",
    "categories": [
      "Steakhouse"
    ],
    "primary_category": "Steakhouse",
    "address": "5880 US Highway 6, Portage, IN 46368",
    "phone": "219-764-7515",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-17",
    "name": "The Social Goat",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": "2542 Portage Mall, Portage, IN 46368",
    "phone": "219-764-4995",
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-18",
    "name": "Tocayos Express Mexican Food",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": "6652 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://business.portageinchamber.com/list/ql/restaurants-food-beverages-21"
  },
  {
    "id": "pt-19",
    "name": "Tate's Place",
    "categories": [
      "Breakfast & Brunch"
    ],
    "primary_category": "Breakfast & Brunch",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-20",
    "name": "Blueberry Hill Pancake House",
    "categories": [
      "Breakfast & Brunch"
    ],
    "primary_category": "Breakfast & Brunch",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-21",
    "name": "Fuji Japanese Restaurant",
    "categories": [
      "Japanese & Sushi"
    ],
    "primary_category": "Japanese & Sushi",
    "address": "5942 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-22",
    "name": "Marina Shores Yacht Club",
    "categories": [
      "American"
    ],
    "primary_category": "American",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-23",
    "name": "Teatery",
    "categories": [
      "Boba Tea"
    ],
    "primary_category": "Boba Tea",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-24",
    "name": "Beijing Chinese Restaurant",
    "categories": [
      "Chinese & Asian"
    ],
    "primary_category": "Chinese & Asian",
    "address": "6214 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-25",
    "name": "Power Nutrition",
    "categories": [
      "Healthy"
    ],
    "primary_category": "Healthy",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-26",
    "name": "Rosewood Family Restaurant",
    "categories": [
      "Family Dining"
    ],
    "primary_category": "Family Dining",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-27",
    "name": "Stone Quarry Lounge",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-28",
    "name": "Shenanigans",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-29",
    "name": "J & J's Pizza Shack",
    "categories": [
      "Pizza"
    ],
    "primary_category": "Pizza",
    "address": "6275 Central Ave, Portage, IN 46368",
    "phone": "219-763-6767",
    "website": "https://jjspizzashack.com",
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-30",
    "name": "El Pueblo Mexican Restaurant",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": null,
    "phone": null,
    "website": "https://elpuebloportageindiana.com",
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-31",
    "name": "Rusty Nail Sports Bar & Grill",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-32",
    "name": "Jade Garden",
    "categories": [
      "Chinese & Asian"
    ],
    "primary_category": "Chinese & Asian",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-33",
    "name": "La Cabaña",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-34",
    "name": "Cinco de Mayo Mexican Bar & Grill",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": "3380 Willowcreek Rd, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-35",
    "name": "Aurelio's Pizza",
    "categories": [
      "Pizza"
    ],
    "primary_category": "Pizza",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-36",
    "name": "Andy's Red Hots",
    "categories": [
      "American"
    ],
    "primary_category": "American",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-37",
    "name": "Mark O's Bar & Grill",
    "categories": [
      "Pub & Bar"
    ],
    "primary_category": "Pub & Bar",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-38",
    "name": "Mexico Lindo Mexican Restaurant Bar & Grill",
    "categories": [
      "Mexican"
    ],
    "primary_category": "Mexican",
    "address": "5908 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-39",
    "name": "First Wok",
    "categories": [
      "Chinese & Asian"
    ],
    "primary_category": "Chinese & Asian",
    "address": null,
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-40",
    "name": "Gelsosomo's Pizzeria",
    "categories": [
      "Pizza"
    ],
    "primary_category": "Pizza",
    "address": null,
    "phone": null,
    "website": "https://gelpizza.com/portage",
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-41",
    "name": "Great Wall Buffet",
    "categories": [
      "Chinese & Asian"
    ],
    "primary_category": "Chinese & Asian",
    "address": "5920 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  },
  {
    "id": "pt-42",
    "name": "Portage House of Pancakes",
    "categories": [
      "Breakfast & Brunch"
    ],
    "primary_category": "Breakfast & Brunch",
    "address": "5900 US Highway 6, Portage, IN 46368",
    "phone": null,
    "website": null,
    "city_slug": "portage",
    "approved": true,
    "is_example": false,
    "featured": false,
    "soup_enabled": false,
    "verificationStatus": "candidate",
    "address_source": "https://www.restaurantji.com/in/portage/"
  }
];
const crownPointSeed=portageSeed;

// Mutable directory collection expected by the shared directory renderer.
const restaurants=portageSeed.map(r=>({...r,categories:[...r.categories]}));
