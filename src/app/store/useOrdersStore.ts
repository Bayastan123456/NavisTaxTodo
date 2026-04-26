import { create } from 'zustand';

export interface Order {
  id: string;
  type: 'taxi' | 'delivery';
  date: string;
  from: string;
  to: string;
  price: string;
  timeEstimate: string;
  classBadge: string;
  driver: {
    name: string;
    carName: string;
  };
}

interface OrdersState {
  orders: Order[];
}

const mockOrders: Order[] = [
  {
    id: '1',
    type: 'taxi',
    date: 'Сегодня',
    from: 'ул. Боконбаева 249',
    to: 'ТЦ Bishkek Park',
    price: '410 сом',
    timeEstimate: '10мин',
    classBadge: 'Эконом',
    driver: { name: 'Райымкулова Раяна Маратовна', carName: 'Черный Lexus ES' }
  },
  {
    id: '2',
    type: 'taxi',
    date: 'Вчера',
    from: 'ул. Боконбаева 249',
    to: 'ТЦ Bishkek Park',
    price: '410 сом',
    timeEstimate: '10мин',
    classBadge: 'Эконом',
    driver: { name: 'Иванов Иван', carName: 'Белый Toyota Camry' }
  },
  {
    id: '3',
    type: 'delivery',
    date: '07.04.2026',
    from: 'ул. Боконбаева 249',
    to: 'ТЦ Bishkek Park',
    price: '410 сом',
    timeEstimate: '10мин',
    classBadge: 'Эконом',
    driver: { name: 'Курьер Раяна', carName: 'Пешком' }
  }
];

export const useOrdersStore = create<OrdersState>(() => ({
  orders: mockOrders,
}));
