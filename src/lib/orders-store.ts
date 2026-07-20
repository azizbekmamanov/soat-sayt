// Zakazlar ma'lumot qatlami — data/orders.json faylida saqlanadi.
import { promises as fs } from "fs";
import path from "path";

export type OrderItem = { id: string; name: string; qty: number; price: number };
export type OrderStatus = "pending" | "confirmed" | "cancelled";
export type Order = {
  id: string;
  createdAt: string; // ISO
  customer: { name: string; phone: string; address?: string; note?: string };
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  // Telegram xabari (tugmalarni tahrirlash uchun)
  tg?: { chatId: string | number; messageId: number };
};

const FILE = path.join(process.cwd(), "data", "orders.json");

export async function getOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(FILE, "utf-8");
    const list = JSON.parse(raw) as Order[];
    // eski zakazlar status'siz bo'lishi mumkin — default beramiz
    return list.map((o) => ({ ...o, status: o.status ?? "pending" }));
  } catch {
    return [];
  }
}

export async function getOrder(id: string): Promise<Order | undefined> {
  const list = await getOrders();
  return list.find((o) => o.id === id);
}

async function writeAll(list: Order[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf-8");
}

export async function addOrder(
  o: Omit<Order, "id" | "createdAt" | "status"> & { status?: OrderStatus }
): Promise<Order> {
  const list = await getOrders();
  const order: Order = {
    ...o,
    status: o.status ?? "pending",
    id: "ORD-" + Date.now().toString(36).toUpperCase(),
    createdAt: new Date().toISOString(),
  };
  list.unshift(order);
  await writeAll(list);
  return order;
}

export async function updateOrder(
  id: string,
  patch: Partial<Order>
): Promise<Order | undefined> {
  const list = await getOrders();
  const idx = list.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  const { id: _i, createdAt: _c, ...safe } = patch;
  void _i;
  void _c;
  list[idx] = { ...list[idx], ...safe };
  await writeAll(list);
  return list[idx];
}
