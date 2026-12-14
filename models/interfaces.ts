export interface Rating {
  rate: number
  count: number
}

export interface Product {
  id: number
  title: string
  price: string
  description: string
  category: string
  image: string | null
  rating: Rating
}

export interface Category {
  id: number
  name: string
}

export interface BuyResponse {
  totalCost: string
  reference: string
  message: string
  error?: string
}
