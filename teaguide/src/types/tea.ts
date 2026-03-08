export interface TeaBrewing {
  temperature: string
  time: string
  ratio: string
  steps: string[]
}

export interface TeaOrigin {
  country: string
  region?: string
}

export interface Tea {
  id: string
  name: string
  origin: TeaOrigin
  brewing: TeaBrewing
  caffeine: string
  theanine: string
  demo: string
}
