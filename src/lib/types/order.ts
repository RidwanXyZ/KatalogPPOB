import type {
  Product,
  ServiceType,
  ProviderType
} from './product'

export interface CustomerOrder {
  name: string
  targetId: string
  service: ServiceType
  provider: ProviderType
  product: Product
}