export type DrinkCategory = 'coffee' | 'non-coffee';

export type Drink = {
  id: string;
  name: string;
  nameTh: string;
  category: DrinkCategory;
  price: number;
  description: string;
};

export type NewDrink = Omit<Drink, 'id'>;

export type Temperature = 'hot' | 'iced' | 'frappe';

export const temperatureLabel: Record<Temperature, string> = {
  hot: 'ร้อน',
  iced: 'เย็น',
  frappe: 'ปั่น',
};

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'picked_up';

export const statusLabel: Record<OrderStatus, string> = {
  pending: 'รอทำ',
  preparing: 'กำลังทำ',
  ready: 'เสร็จแล้ว รับได้เลย',
  picked_up: 'รับแล้ว',
};

export const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'preparing',
  preparing: 'ready',
  ready: 'picked_up',
};

export type Order = {
  id: string;
  customerName: string;
  menuId: string;
  // ราคาต่อแก้ว ณ ตอนที่สั่ง
  unitPrice: number;
  quantity: number;
  temperature: Temperature;
  comment: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
};

export type NewOrder = Pick<Order, 'customerName' | 'menuId' | 'quantity' | 'temperature' | 'comment'>;

export type OrderChanges = Partial<Pick<Order, 'quantity' | 'comment' | 'status'>>;
