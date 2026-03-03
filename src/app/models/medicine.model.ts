export interface medicine {
  id?: string ;
  name: string;
  type: 'tablet' | 'needle';
  quantity: number;
  unit: string;
  expiryDate: string;
}