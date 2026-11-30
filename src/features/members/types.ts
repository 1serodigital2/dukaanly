export interface ShopInvitation {
  id: number;
  shop_id: number;
  email: string;
  role: string;
  invited_by: string;
}