export interface PlantInfo {
  id: string;
  name: string;
  hindiName?: string;
  category: string;
  image: string;
  difficulty: 'Easy' | 'Moderate' | 'Expert';
  temp: string;
  humidity: string;
  light: string;
  cycleWeeks: string;
  description: string;
  benefits: string[];
  usage: string[];
  recipes: { name: string; desc: string }[];
  suggestedProductIds: string[];
}
