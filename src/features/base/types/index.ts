// 基地
export interface Base {
  id: number
  contact_person: string
  telephone: string
  base_name: string
  position: string[]
  area: number
  area_name: string
  area_options: AreaOption[]
  address: string
  base_type: number[]
  base_type_options: BaseTypeOption[]
  visit_form: string
  is_charge: string
  opening_date: string
  opening_time: string
  intro: string
  thumb: Thumb[]
  state: boolean
}

export interface AreaOption {
  id: number
  name: string
}

export interface BaseTypeOption {
  id: number
  name: string
}

export interface Thumb {
  url: string
}


// 新增基地
export type CreateBaseInput = Pick<Base, 'base_name' | 'contact_person' | 'telephone' | 'base_type' | 'area' | 'position' | 'visit_form' | 'is_charge' | 'opening_date' | 'opening_time' | 'intro' | 'thumb'>

// 修改基地
export type UpdateBaseInput = Partial<CreateBaseInput> & { id: number }
