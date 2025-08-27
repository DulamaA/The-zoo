export interface Animal {
  id: number | string;
  name: string;
  imageUrl?: string;
  image?: string;
  latinName?: string;
  yearOfBirth?: number;
  medicine?: string;
  shortDescription?: string;
  longDescription?: string;
  lastFed: string;
}
