export type ServiceType =
  | 'pulsa'
  | 'data'
  | 'topup'

export type ProviderType =
  | 'telkomsel'
  | 'indosat'
  | 'xl'
  | 'tri'
  | 'smartfren'
  | 'wifi'
  | 'pln'
  | 'ml'
  | 'ff'
  | 'pubg'
  | 'deltaforce'

export interface Product {
  id: string
  name: string
  service: ServiceType
  provider: ProviderType
  price: number
  available: boolean
  image?: string
  description?: string
}