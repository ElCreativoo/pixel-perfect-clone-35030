export const salonPrices = [
  { id: "hair-beard", de: "Haarschnitt & Bart", en: "Haircut & beard", chf: 65 },
  { id: "youth", de: "Jugendliche bis 16 Jahre", en: "Youth up to 16 years", chf: 35, maxAge: 16 },
  { id: "children", de: "Kinder bis 10 Jahre", en: "Children up to 10 years", chf: 28, maxAge: 10 },
  { id: "eyebrows", de: "Augenbrauen", en: "Eyebrows", chf: 27 },
  { id: "haircut", de: "Haarschnitt", en: "Haircut", chf: 40 },
  { id: "beard", de: "Bart", en: "Beard", chf: 25 },
  { id: "wax", de: "Wachs", en: "Wax", chf: 25 },
  { id: "hair-colour", de: "Haarfarbe", en: "Hair colour", chf: 35 },
  { id: "beard-colour", de: "Bartfarbe", en: "Beard colour", chf: 20 },
  { id: "wash-brushing", de: "Waschen & Brushing", en: "Wash & brushing", chf: 17 },
] as const;

export const salonPriceGroups = [
  { id: "haircuts", de: "Haarschnitte", en: "Haircuts", serviceIds: ["haircut", "youth", "children"] },
  { id: "beard-care", de: "Bart & Pflege", en: "Beard & care", serviceIds: ["beard"] },
  { id: "colour", de: "Farbe", en: "Colour", serviceIds: ["hair-colour", "beard-colour"] },
  { id: "extras", de: "Zusatzleistungen", en: "Additional services", serviceIds: ["eyebrows", "wax", "wash-brushing"] },
] as const;

export const featuredSalonPrice = salonPrices.find(service => service.id === "hair-beard");