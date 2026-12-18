import { promises as fs } from "node:fs";
import path from "node:path";
import type { Order, PaymentMethod } from "./commerce";

const dataDir = path.join(process.cwd(), ".data");
const ordersFile = path.join(dataDir, "orders.json");
const messagesFile = path.join(dataDir, "messages.json");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, value: unknown) {
  await fs.mkdir(dataDir, { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

export function newOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `CD-${stamp}${rand}`;
}

export function demoReference(method: PaymentMethod): string {
  const digits = () => Math.floor(100 + Math.random() * 900);
  if (method === "mbway") return `MBW ${digits()} ${digits()}`;
  if (method === "multibanco") return `ENT ${digits()} ${digits()} ${digits()}`;
  return `CARD-${Math.random().toString(36).toUpperCase().slice(2, 10)}`;
}

export async function saveOrder(order: Order): Promise<void> {
  const all = await readJson<Order[]>(ordersFile, []);
  all.push(order);
  await writeJson(ordersFile, all);
}

export async function getOrder(id: string): Promise<Order | null> {
  const all = await readJson<Order[]>(ordersFile, []);
  return all.find((o) => o.id === id) ?? null;
}

export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export async function saveMessage(message: ContactMessage): Promise<void> {
  const all = await readJson<ContactMessage[]>(messagesFile, []);
  all.push(message);
  await writeJson(messagesFile, all);
}
