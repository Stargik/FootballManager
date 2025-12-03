export interface PlayerFilter {
  country?: string;
  position?: string;
  minAge?: number;
  maxAge?: number;
  offset?: number;
  limit?: number;
}

export interface Player {
  name: string | null;
  wikidataId: string | null;
  wikidataUrl: string | null;
  country: string | null;
  position: string | null;
  age: number | null;
  dateOfBirth: string | null;
  dateOfDeath: string | null;
  isAlive: boolean;
  imageUrl: string | null;
  transfermarktUrl: string | null;
}

export interface ClubHistory {
  clubName: string | null;
  wikidataUrl: string | null;
  startDate: string | null;
  endDate: string | null;
  period: string | null;
}

export interface PlayerDetail {
  name: string | null;
  wikidataUrl: string | null;
  country: string | null;
  position: string | null;
  age: number | null;
  dateOfBirth: string | null;
  dateOfDeath: string | null;
  isAlive: boolean;
  imageUrl: string | null;
  transfermarktUrl: string | null;
  placeOfBirth: string | null;
  height: number | null;
  clubHistory: ClubHistory[];
}
