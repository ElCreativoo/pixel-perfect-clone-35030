export const salon = {
  name: "Coiffeur GLANZ",
  street: "Via dal Bagen 52",
  city: "St. Moritz",
  phone: "076 788 10 16",
  phoneUrl: "tel:+41767881016",
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Via%20dal%20Bagen%2052%2C%20St.%20Moritz%2C%20Schweiz",
};

export type SalonOpeningHour = {
  de: string;
  en: string;
  time: string;
  closed?: boolean;
};

// Opening hours taken over from the earlier Coiffeur Saleh salon at the owner's request.
export const salonOpeningHours: SalonOpeningHour[] = [
  { de: "Montag", en: "Monday", time: "09:00 – 19:00" },
  { de: "Dienstag", en: "Tuesday", time: "09:00 – 19:00" },
  { de: "Mittwoch", en: "Wednesday", time: "09:00 – 19:00" },
  { de: "Donnerstag", en: "Thursday", time: "09:00 – 19:00" },
  { de: "Freitag", en: "Friday", time: "09:00 – 20:00" },
  { de: "Samstag", en: "Saturday", time: "09:00 – 18:00" },
  { de: "Sonntag", en: "Sunday", time: "", closed: true },
];
