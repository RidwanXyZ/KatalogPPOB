import type {
  ProviderType,
  ServiceType
} from '../types/product'

export interface ServiceOption {
  id: ServiceType
  name: string
  description: string
}

export interface ProviderOption {
  id: ProviderType
  name: string
}

export const SERVICES: ServiceOption[] = [
  {
    id: 'pulsa',
    name: 'Pulsa',
    description: 'Pulsa reguler semua kebutuhan'
  },
  {
    id: 'data',
    name: 'Paket Data',
    description: 'Paket internet dan kuota'
  },
  {
    id: 'topup',
    name: 'Top Up',
    description: 'Isi saldo, tagihan, dan game'
  }
]

export const PROVIDERS: Record<
  ServiceType,
  ProviderOption[]
> = {
  pulsa: [
    { id: 'telkomsel', name: 'Telkomsel' },
    { id: 'indosat', name: 'Indosat' },
    { id: 'xl', name: 'XL' },
    { id: 'tri', name: 'Tri' },
    { id: 'smartfren', name: 'Smartfren' }
  ],

  data: [
    { id: 'telkomsel', name: 'Telkomsel' },
    { id: 'indosat', name: 'Indosat' },
    { id: 'xl', name: 'XL' },
    { id: 'tri', name: 'Tri' },
    { id: 'smartfren', name: 'Smartfren' },
    { id: 'wifi', name: 'WiFi' }
  ],

  topup: [
    { id: 'wifi', name: 'WiFi' },
    { id: 'pln', name: 'PLN Token' },
    { id: 'ml', name: 'Mobile Legends' },
    { id: 'ff', name: 'Free Fire' },
    { id: 'pubg', name: 'PUBG Mobile' },
    { id: 'deltaforce', name: 'Delta Force' }
  ]
}