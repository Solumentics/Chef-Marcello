export const menuData = {
  pizzas: {
    classiques: [
      { name: "Marinara", price: "6 000 FCFA" },
      { name: "Margherita", price: "7 500 / 8 000 FCFA" },
      { name: "Norma", price: "8 000 FCFA" },
    ],
    specialites: [
      { name: "Boscaiola", price: "8 000 FCFA" },
      { name: "4 Formaggi", price: "10 500 FCFA" },
      { name: "Parmigiana", price: "10 500 FCFA" },
      { name: "Friarelli", price: "9 500 FCFA" },
      { name: "Pugliese", price: "8 500 FCFA" },
      { name: "Romana", price: "8 000 FCFA" },
      { name: "Parmesane", price: "9 000 FCFA" },
    ],
  },
  pastas: {
    classiques: [
      { name: "Carbonara", price: "8 500 FCFA" },
      { name: "Amatriciana", price: "8 500 FCFA" },
      { name: "Arrabbiata", price: "8 000 FCFA" },
    ],
    specialites: [
      { name: "Bolognese", price: "9 000 FCFA" },
      { name: "Al Pesto", price: "9 500 FCFA" },
    ],
  },
  salads: [
    { name: "Salade Chef Marcello", price: "7 500 FCFA" },
    { name: "Insalata Mediterranea", price: "7 500 FCFA" },
    { name: "Salade Végétarienne", price: "5 000 FCFA" },
  ],
  antipasti: [
    { name: "Prosciutto di Parma & Mozzarella di Bufala", price: "12 500 / 16 000 FCFA" },
    { name: "Caprese di Bufala", price: "12 000 FCFA" },
  ],
  grills: [
    { name: "Spiedini di Mare", price: "10 000 FCFA" },
    { name: "Spiedini di Gamberi", price: "10 000 FCFA" },
    { name: "Spiedini di Pollo", price: "8 500 FCFA" },
  ],
}

export const reviews = [
  {
    name: "Şeref Yıldırım",
    rating: 4,
    text: "Un endroit agréable, calme et propre. Cuisine italienne authentique. Prix plus élevés que la moyenne à Yaoundé.",
  },
  {
    name: "Bayiha Samuel",
    rating: 5,
    text: "Je recommande vivement ! Un cadre sublime et des plats délicieux avec un personnel professionnel.",
  },
]

export const services = [
  "terrace",
  "takeaway",
  "delivery",
  "seating",
  "wifi",
  "bar",
  "tableService",
  "parking",
  "wheelchair",
  "familyFriendly",
  "kidsMenu",
] as const

export const restaurantInfo = {
  name: "Restaurant Italien – Chef Marcello",
  address: "Cercle Hippique, Yaoundé, Cameroun",
  phone: "+237 650 12 99 31",
  mapsCode: "WF2W+3G Yaoundé",
  type: "Italian Restaurant",
}
