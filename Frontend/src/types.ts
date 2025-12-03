export interface PlayerFilter {
  country?: string;
  position?: string;
  minAge?: number;
  maxAge?: number;
}

export interface Player {
  name: string | null;
  wikidataUrl: string | null;
  country: string | null;
  position: string | null;
  age: number | null;
  dateOfBirth: string | null;
  imageUrl: string | null;
  transfermarktUrl: string | null;
}
