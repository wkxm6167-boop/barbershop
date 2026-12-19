export const INITIAL_BARBERS = [
  {
    id: "b1",
    name: "Usta Alisher",
    specialty: {
      uz: "Fade & Klassik",
      ru: "Фейд и Классика",
      en: "Fade & Classic",
    },
    experience: 7,
    price: 80000,
    rating: 4.9,
    status: "free",
    waitTime: 0,
    clientsCount: 142,
    revenue: 11360000,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
  },
  {
    id: "b2",
    name: "Usta Jahongir",
    specialty: {
      uz: "Soqol & Stil",
      ru: "Борода и Стиль",
      en: "Beard & Styling",
    },
    experience: 5,
    price: 65000,
    rating: 4.8,
    status: "busy",
    waitTime: 25,
    clientsCount: 118,
    revenue: 7670000,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
  },
  {
    id: "b3",
    name: "Usta Sardor",
    specialty: {
      uz: "Crop & Tekstura",
      ru: "Кроп и Текстура",
      en: "Crop & Texture",
    },
    experience: 6,
    price: 75000,
    rating: 4.9,
    status: "free",
    waitTime: 0,
    clientsCount: 130,
    revenue: 9750000,
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces",
  },
];

// Совместимость с импортом `import { BARBERS } from './data/mockData'` в App.jsx
export const BARBERS = INITIAL_BARBERS;

export const formatMoney = (val) => {
  const num = Number(val);
  return (Number.isFinite(num) ? num : 0).toLocaleString("ru-RU");
};

export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
];