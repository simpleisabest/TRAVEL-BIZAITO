import type { ThemeKey } from "@/data/countries";
import type { Localized } from "@/i18n";

export const themeLabels: Record<ThemeKey, Localized> = {
  food: { ko: "먹거리", en: "Food" },
  nature: { ko: "자연", en: "Nature" },
  city: { ko: "도시", en: "City" },
  history: { ko: "역사·유적", en: "History" },
  beach: { ko: "바다", en: "Beach" },
  shopping: { ko: "쇼핑", en: "Shopping" },
  festival: { ko: "축제", en: "Festivals" },
  camping: { ko: "캠핑", en: "Camping" },
  family: { ko: "가족", en: "Family" },
  photo: { ko: "사진", en: "Photography" },
};

export const themeKeys = Object.keys(themeLabels) as ThemeKey[];
