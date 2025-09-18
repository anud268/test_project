export interface User {
  id: number
  name: string
  username:string
  email: string
}
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface UserState {
  users: any[]
  product: any[]
  loading: boolean
  error: string | null
}
