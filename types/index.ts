// Type definitions for the application

export interface User {
  id: number
  name: string
  email: string
  phone?: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface Cafe {
  id: number
  name: string
  address: string
  phone: string
  description: string
  image?: string
  images?: string[]
  rating: number
  reviewCount: number
  status: "operating" | "closed"
  openTime: string
  closeTime: string
  wifi: boolean
  outlet: boolean
  ownerId: number
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: number
  userId: number
  cafeId: number
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}

export interface Promotion {
  id: number
  cafeId: number
  name: string
  description: string
  discountType: "percentage" | "fixed" | "free"
  discountValue: number
  startDate: string
  endDate: string
  status: "active" | "scheduled" | "expired"
  views: number
  createdAt: string
  updatedAt: string
}

export interface CafeOwner {
  id: number
  userId: number
  cafes: Cafe[]
  status: "active" | "locked"
  createdAt: string
  updatedAt: string
}

export interface AdminUser extends User {
  role: "admin"
  permissions: string[]
}

export interface Favorite {
  id: number
  userId: number
  cafeId: number
  createdAt: string
}

export interface CafeRegistrationRequest {
  id: number
  cafeName: string
  ownerName: string
  ownerEmail: string
  address: string
  phone: string
  description: string
  requestDate: string
  status: "pending" | "approved" | "rejected"
}
