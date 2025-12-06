export interface GreetingData {
  greeting: string;
  language: string;
  pronunciation: string;
  englishTranslation: string;
  culturalNote: string;
}

export enum VoiceName {
  Kore = 'Kore',
  Puck = 'Puck',
  Fenrir = 'Fenrir',
  Charon = 'Charon',
  Zephyr = 'Zephyr',
}
