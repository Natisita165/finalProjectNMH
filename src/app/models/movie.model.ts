export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  description?: string;
  status: 'active' | 'inactive';
}