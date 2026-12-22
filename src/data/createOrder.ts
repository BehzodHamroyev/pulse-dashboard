import { pick, pickWeighted, type Random } from './random'
import { CATEGORIES, CHANNELS, REGIONS, type Category, type Order, type OrderStatus } from './types'

const FIRST_NAMES = ['Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Lucas', 'Mia', 'Ethan', 'Sofia', 'Leo', 'Amara', 'Kenji', 'Layla', 'Mateo', 'Aisha', 'Hugo', 'Yuna', 'Omar', 'Clara', 'Ravi']
const LAST_NAMES = ['Smith', 'Garcia', 'Müller', 'Rossi', 'Tanaka', 'Silva', 'Kim', 'Novak', 'Haddad', 'Patel', 'Dubois', 'Jensen', 'Costa', 'Okafor', 'Lindqvist', 'Moreau', 'Nakamura', 'Ivanova', 'Brown', 'Santos']

const CHANNEL_WEIGHTS = [0.4, 0.3, 0.2, 0.1]
const REGION_WEIGHTS = [0.34, 0.28, 0.2, 0.11, 0.07]
const CATEGORY_WEIGHTS = [0.22, 0.24, 0.26, 0.15, 0.13]
const BASE_PRICE: Record<Category, number> = {
  Electronics: 180,
  Home: 75,
  Fashion: 60,
  Sports: 90,
  Beauty: 40,
}

function pickStatus(random: Random): OrderStatus {
  const roll = random()
  if (roll < 0.05) return 'refunded'
  if (roll < 0.1) return 'pending'
  return 'paid'
}

export function createOrder(random: Random, id: number, createdAt: number): Order {
  const category = pickWeighted(random, CATEGORIES, CATEGORY_WEIGHTS)
  const price = BASE_PRICE[category] * (0.4 + random() * 1.6)
  return {
    id: `ORD-${id}`,
    createdAt,
    customer: `${pick(random, FIRST_NAMES)} ${pick(random, LAST_NAMES)}`,
    region: pickWeighted(random, REGIONS, REGION_WEIGHTS),
    channel: pickWeighted(random, CHANNELS, CHANNEL_WEIGHTS),
    category,
    amountCents: Math.round(price * 100),
    status: pickStatus(random),
  }
}
